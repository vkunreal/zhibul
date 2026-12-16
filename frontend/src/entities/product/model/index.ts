export interface ProductImage {
  item_id: number
  src: string
  is_main: number
}

export interface ProductOption {
  id: number
  item_id: number
  position: number
  name: string
  value: string
  show_item: number
  show_menu: number
  is_dropdown: number
}

export interface ProductFile {
  item_id: number
  src: string
  title: string
  icon: string
}

export interface Product {
  id: number
  code: string
  position: number
  category_url: string
  category_name: string
  category_id: number
  url: string
  name: string
  description: string
  manufacturer: string
  brand: string
  price: number | null
  valute_id: number
  purchase_price: number
  profitabilaty: number
  price_postfix: string
  display_price: string
  seo_title: string
  seo_description: string
  seo_keywords: string | null
  /** Видимость товара. API отдаёт 0/1. */
  is_active: boolean | number
  /** Только по заказу. API отдаёт 0/1. */
  is_order_only: boolean | number
  images: ProductImage[]
  menuOptions: ProductOption[]
  files: ProductFile[]
}

export interface ProductsPage {
  data: Product[]
  count: number
  next: string | null
  prev: string | null
}

export interface CategoryItemsQuery {
  page: number
  limit: number
}

export interface SearchItemsQuery extends CategoryItemsQuery {
  q: string
}
