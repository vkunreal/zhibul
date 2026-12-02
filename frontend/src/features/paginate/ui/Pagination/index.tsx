'use client'

import cn from 'classnames'
import Link from 'next/link'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { ChangeEvent, FC } from 'react'

import {
  DEFAULT_LIMIT,
  LIMIT_LABEL,
  LIMIT_OPTIONS,
  NAV_LABEL,
  NEXT_LABEL,
  PREV_LABEL,
} from '../../constants'
import { PaginationProps, PaginationState } from '../../interfaces'
import { getPageItems, getTotalPages } from '../../lib'

import styles from './styles.module.scss'

export const Pagination: FC<PaginationProps> = ({ page, limit, count }) => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  // Даже при самом маленьком лимите всё влезает на одну страницу — блок не нужен.
  // Выход стоит после хуков: хуки должны вызываться при каждом рендере.
  if (count <= LIMIT_OPTIONS[0]) {
    return null
  }

  const totalPages = getTotalPages(count, limit)

  // Берём текущий адрес целиком, чтобы не потерять другие параметры (например, view),
  // и меняем только page/limit. Значения по умолчанию в адрес не пишем:
  // первая страница категории должна быть просто /menu/slug, без ?page=1.
  const buildHref = (changes: Partial<PaginationState>) => {
    const params = new URLSearchParams(searchParams.toString())
    const next = { page, limit, ...changes }

    if (next.page > 1) params.set('page', String(next.page))
    else params.delete('page')

    if (next.limit !== DEFAULT_LIMIT) params.set('limit', String(next.limit))
    else params.delete('limit')

    const query = params.toString()

    return query ? `${pathname}?${query}` : pathname
  }

  const prevClassName = cn(styles.page, styles.arrow, styles.prev)
  const nextClassName = cn(styles.page, styles.arrow, styles.next)

  // При другом лимите текущей страницы может уже не быть, поэтому возвращаемся на первую.
  const changeLimit = (event: ChangeEvent<HTMLSelectElement>) => {
    router.push(buildHref({ page: 1, limit: Number(event.target.value) }))
  }

  return (
    <nav className={styles.pagination} aria-label={NAV_LABEL}>
      {totalPages > 1 && (
        <ul className={styles.pages}>
          {/* На краях стрелка остаётся на месте, но становится span: ссылки в никуда быть не должно */}
          <li>
            {page > 1 ? (
              <Link
                href={buildHref({ page: page - 1 })}
                className={prevClassName}
                aria-label={PREV_LABEL}
              />
            ) : (
              <span
                className={cn(prevClassName, styles.disabled)}
                aria-hidden
              />
            )}
          </li>

          {/* Многоточий может быть два, поэтому ключ у них по индексу, а у страниц — по номеру */}
          {getPageItems(page, totalPages).map((item, index) => (
            <li key={item === 'gap' ? `gap-${index}` : item}>
              {item === 'gap' ? (
                <span className={styles.gap}>…</span>
              ) : (
                <Link
                  href={buildHref({ page: item })}
                  className={cn(styles.page, {
                    [styles.active]: item === page,
                  })}
                  aria-current={item === page ? 'page' : undefined}
                >
                  {item}
                </Link>
              )}
            </li>
          ))}

          <li>
            {page < totalPages ? (
              <Link
                href={buildHref({ page: page + 1 })}
                className={nextClassName}
                aria-label={NEXT_LABEL}
              />
            ) : (
              <span
                className={cn(nextClassName, styles.disabled)}
                aria-hidden
              />
            )}
          </li>
        </ul>
      )}

      <label className={styles.limit}>
        <span>{LIMIT_LABEL}</span>
        <select
          className={styles.select}
          value={limit}
          onChange={changeLimit}
        >
          {LIMIT_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>
    </nav>
  )
}
