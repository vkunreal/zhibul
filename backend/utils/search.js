const { newStemmer } = require('snowball-stemmers')

const ru = newStemmer('russian')
const en = newStemmer('english')

const MAX_QUERY_LENGTH = 100
const MAX_TERMS = 8
// Короткие слова не стеммим: «вт», «мм», «м12» и так уже основа.
const MIN_STEM_LENGTH = 4

// Слова и числа — отдельные токены, поэтому «40вт» и «40 вт» дают одно и то же: 40, вт.
// Дробь внутри числа сохраняется: «1.5» остаётся одним токеном.
const TOKEN_REGEXP = /\p{L}+|\d+(?:[.,]\d+)?/gu

const stem = (word) => {
  if (word.length < MIN_STEM_LENGTH || /^\d/.test(word)) return word

  const stemmer = /\p{Script=Cyrillic}/u.test(word) ? ru : en
  const result = stemmer.stem(word)

  return result.length >= 2 ? result : word
}

// «Болты 40ВТ» → ['болт', '40', 'вт']. Повторы убираются, порядок сохраняется.
const toSearchTerms = (query) => {
  const words =
    String(query || '')
      .slice(0, MAX_QUERY_LENGTH)
      .toLowerCase()
      .replace(/ё/g, 'е')
      .match(TOKEN_REGEXP) || []

  return [...new Set(words.map(stem))].slice(0, MAX_TERMS)
}

// % и _ в LIKE — метасимволы, во вводе они должны искаться как обычный текст.
const escapeLike = (value) => String(value).replace(/[\\%_]/g, '\\$&')

module.exports = { toSearchTerms, escapeLike, MAX_QUERY_LENGTH }
