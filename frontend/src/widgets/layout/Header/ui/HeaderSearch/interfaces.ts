import { Product } from '@/entities/product'

export interface SearchResults {
  query: string
  items: Product[]
  count: number
}

export interface HeaderSearchProps {
  className?: string
}
