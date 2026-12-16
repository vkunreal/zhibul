import { SEARCH_PATH, SEARCH_RETURN_KEY } from '../constants'

/**
 * Адрес страницы поиска. params — текущие параметры (view, limit),
 * их сохраняем, а страницу сбрасываем: у нового запроса другие результаты.
 */
export const buildSearchHref = (query: string, params?: URLSearchParams) => {
  const nextParams = new URLSearchParams(params)

  nextParams.delete('page')

  if (query) nextParams.set('q', query)
  else nextParams.delete('q')

  const search = nextParams.toString()

  return search ? `${SEARCH_PATH}?${search}` : SEARCH_PATH
}

export const rememberSearchReturn = () => {
  const { pathname, search } = window.location

  if (pathname !== SEARCH_PATH) {
    sessionStorage.setItem(SEARCH_RETURN_KEY, `${pathname}${search}`)
  }
}

export const getSearchReturn = () =>
  sessionStorage.getItem(SEARCH_RETURN_KEY) ?? '/'
