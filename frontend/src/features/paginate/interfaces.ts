export interface PaginationProps {
  page: number
  limit: number
  count: number
}

export interface PaginationSearchParams {
  page?: string
  limit?: string
}

export interface PaginationState {
  page: number
  limit: number
}

export type PageItem = number | 'gap'
