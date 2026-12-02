import { Product } from '@/entities/product'

export interface ProductListProps {
  products: Product[]
  currentView: 'grid' | 'list'
  page: number
  limit: number
  count: number
}
