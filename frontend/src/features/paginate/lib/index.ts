import { DEFAULT_LIMIT, LIMIT_OPTIONS, SIBLING_PAGES } from '../constants'
import {
  PageItem,
  PaginationSearchParams,
  PaginationState,
} from '../interfaces'

export const parsePagination = ({
  page,
  limit,
}: PaginationSearchParams): PaginationState => {
  const parsedPage = Number(page)
  const parsedLimit = Number(limit)

  return {
    page: Number.isInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1,
    limit: LIMIT_OPTIONS.includes(parsedLimit) ? parsedLimit : DEFAULT_LIMIT,
  }
}

export const getTotalPages = (count: number, limit: number) =>
  Math.max(Math.ceil(count / limit), 1)

export const getPageItems = (page: number, totalPages: number): PageItem[] => {
  const pages = new Set([1, totalPages])

  for (let item = page - SIBLING_PAGES; item <= page + SIBLING_PAGES; item++) {
    if (item >= 1 && item <= totalPages) pages.add(item)
  }

  const sorted = [...pages].sort((a, b) => a - b)

  return sorted.flatMap((item, index): PageItem[] => {
    const prev = sorted[index - 1]
    if (prev === undefined || item - prev === 1) return [item]
    if (item - prev === 2) return [prev + 1, item]
    return ['gap', item]
  })
}
