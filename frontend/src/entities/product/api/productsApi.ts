import { apiGet } from '@/shared/api'

import {
  CategoryItemsQuery,
  Product,
  ProductOption,
  ProductsPage,
  SearchItemsQuery,
} from '..'

const toProductsPage = (response?: ProductsPage): ProductsPage => ({
  data: response?.data ?? [],
  count: response?.count ?? 0,
  next: response?.next ?? null,
  prev: response?.prev ?? null,
})

export const productsApi = {
  endpoints: {
    products: '/api/items/',
    categoryItems: (slug: string, { page, limit }: CategoryItemsQuery) =>
      `/api/items/${slug}?page=${page}&limit=${limit}`,
    searchItems: ({ q, page, limit }: SearchItemsQuery) =>
      `/api/search?${new URLSearchParams({
        q,
        page: String(page),
        limit: String(limit),
      })}`,
    product: (slug: string) => `/api/item/${slug}`,
    productOptions: (id: number) => `/api/options/${id}`,
  },

  async getAllProducts() {
    const products = await apiGet<Product[]>(this.endpoints.products)

    return products || []
  },

  async getCategoryItems(
    slug: string,
    query: CategoryItemsQuery,
  ): Promise<ProductsPage> {
    const response = await apiGet<ProductsPage>(
      this.endpoints.categoryItems(slug, query),
    )

    return toProductsPage(response)
  },

  async searchItems(
    query: SearchItemsQuery,
    init?: RequestInit,
  ): Promise<ProductsPage> {
    const response = await apiGet<ProductsPage>(
      this.endpoints.searchItems(query),
      600,
      init,
    )

    return toProductsPage(response)
  },

  async getProduct(slug: string) {
    const product = await apiGet<Product>(this.endpoints.product(slug))

    return product || null
  },

  async getProductOptions(id: number) {
    const options = await apiGet<ProductOption[]>(
      this.endpoints.productOptions(id),
    )

    return options || []
  },
}
