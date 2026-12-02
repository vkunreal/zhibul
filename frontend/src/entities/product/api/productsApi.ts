import { apiGet } from '@/shared/api'

import { CategoryItemsQuery, Product, ProductOption, ProductsPage } from '..'

export const productsApi = {
  endpoints: {
    products: '/api/items/',
    categoryItems: (slug: string, { page, limit }: CategoryItemsQuery) =>
      `/api/items/${slug}?page=${page}&limit=${limit}`,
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

    return {
      data: response?.data ?? [],
      count: response?.count ?? 0,
      next: response?.next ?? null,
      prev: response?.prev ?? null,
    }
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
