'use client'

import cn from 'classnames'
import { usePathname, useRouter } from 'next/navigation'
import { FC, useEffect, useRef, useState } from 'react'

import { productsApi } from '@/entities/product'
import {
  buildSearchHref,
  rememberSearchReturn,
  SEARCH_DEBOUNCE_MS,
  SEARCH_PATH,
} from '@/features/searchProducts'
import { useDebouncedValue } from '@/shared/lib'
import { ButtonLink, Loader, SearchInput } from '@/shared/ui'

import {
  NOTHING_FOUND_LABEL,
  SEARCH_PREVIEW_LIMIT,
  SHOW_MORE_LABEL,
} from '../../constants'

import { HeaderSearchProps, SearchResults } from './interfaces'
import { SearchPreviewItem } from './SearchPreviewItem'
import styles from './styles.module.scss'

export const HeaderSearch: FC<HeaderSearchProps> = ({ className }) => {
  const router = useRouter()
  const pathname = usePathname()
  const rootRef = useRef<HTMLDivElement>(null)
  const [query, setQuery] = useState('')
  const [isOpen, setIsOpen] = useState(false)
  const [results, setResults] = useState<SearchResults | null>(null)
  const debouncedQuery = useDebouncedValue(query.trim(), SEARCH_DEBOUNCE_MS)
  const previousPathname = useRef(pathname)

  // Инпут живёт в шапке и не размонтируется на странице поиска.
  // После «Назад» запрос больше не нужен.
  useEffect(() => {
    const leftSearch =
      previousPathname.current === SEARCH_PATH && pathname !== SEARCH_PATH

    previousPathname.current = pathname

    if (!leftSearch) return

    setQuery('')
    setResults(null)
    setIsOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!debouncedQuery) return

    // Ответ на старый запрос может прийти позже нового — старый отменяем.
    const controller = new AbortController()

    productsApi
      .searchItems(
        { q: debouncedQuery, page: 1, limit: SEARCH_PREVIEW_LIMIT },
        { cache: 'no-store', signal: controller.signal },
      )
      .then(({ data, count }) => {
        if (controller.signal.aborted) return

        setResults({ query: debouncedQuery, items: data, count })
      })

    return () => controller.abort()
  }, [debouncedQuery])

  useEffect(() => {
    if (!isOpen) return

    const closeOnOutsideClick = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setIsOpen(false)
    }

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
    }

    document.addEventListener('mousedown', closeOnOutsideClick)
    document.addEventListener('keydown', closeOnEscape)

    return () => {
      document.removeEventListener('mousedown', closeOnOutsideClick)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [isOpen])

  // На странице поиска есть своё большое поле.
  if (pathname === SEARCH_PATH) {
    return null
  }

  const trimmedQuery = query.trim()
  const searchHref = buildSearchHref(trimmedQuery)
  const currentResults =
    trimmedQuery === debouncedQuery && results?.query === debouncedQuery
      ? results
      : null
  const isLoading = !!trimmedQuery && !currentResults

  const close = () => setIsOpen(false)

  const goToSearch = () => {
    if (!trimmedQuery) return

    rememberSearchReturn()
    close()
    router.push(searchHref)
  }

  return (
    <div ref={rootRef} className={cn(styles.root, className)}>
      <SearchInput
        value={query}
        onChange={(event) => {
          setQuery(event.target.value)
          setIsOpen(true)
        }}
        onFocus={() => setIsOpen(true)}
        onSubmit={goToSearch}
        isLoading={isLoading}
        aria-label="Поиск товаров"
      />

      {isOpen && trimmedQuery && (
        <div className={styles.dropdown}>
          {isLoading && (
            <div className={styles.status}>
              <Loader size={28} />
            </div>
          )}

          {currentResults && !currentResults.items.length && (
            <p className={styles.status}>{NOTHING_FOUND_LABEL}</p>
          )}

          {!!currentResults?.items.length && (
            <ul className={styles.list}>
              {currentResults.items.map((product) => (
                <li key={product.id}>
                  <SearchPreviewItem product={product} onSelect={close} />
                </li>
              ))}
            </ul>
          )}

          {currentResults &&
            currentResults.count > currentResults.items.length && (
              <ButtonLink
                href={searchHref}
                size="small"
                uppercase
                className={styles.more}
                onClick={() => {
                  rememberSearchReturn()
                  close()
                }}
              >
                {SHOW_MORE_LABEL}
              </ButtonLink>
            )}
        </div>
      )}
    </div>
  )
}
