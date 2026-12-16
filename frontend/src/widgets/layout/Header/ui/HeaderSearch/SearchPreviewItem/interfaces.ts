import { Product } from '@/entities/product'

export interface SearchPreviewItemProps {
  product: Product
  onSelect: () => void
}
