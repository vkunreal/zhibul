'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { FC, useEffect, useState, useTransition } from 'react'

import { useDebouncedValue } from '@/shared/lib'
import { SearchInput } from '@/shared/ui'

import { SEARCH_DEBOUNCE_MS } from '../../constants'
import { buildSearchHref } from '../../lib'

import { SearchPageFieldProps } from './interfaces'

export const SearchPageField: FC<SearchPageFieldProps> = ({ query }) => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [value, setValue] = useState(query)
  const [isPending, startTransition] = useTransition()
  const debouncedValue = useDebouncedValue(value.trim(), SEARCH_DEBOUNCE_MS)

  // replace, а не push: каждая буква не должна становиться записью в истории,
  // иначе «Назад» в браузере будет стирать запрос по символу.
  useEffect(() => {
    if (debouncedValue === query) return

    startTransition(() => {
      router.replace(buildSearchHref(debouncedValue, searchParams), {
        scroll: false,
      })
    })
  }, [debouncedValue, query, router, searchParams])

  const submit = () => {
    startTransition(() => {
      router.replace(buildSearchHref(value.trim(), searchParams), {
        scroll: false,
      })
    })
  }

  return (
    <SearchInput
      size="large"
      value={value}
      onChange={(event) => setValue(event.target.value)}
      onSubmit={submit}
      isLoading={isPending || value.trim() !== debouncedValue}
      aria-label="Поиск товаров"
    />
  )
}
