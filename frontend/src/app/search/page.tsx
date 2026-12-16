import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { productsApi } from '@/entities/product'
import {
  getTotalPages,
  PaginationSearchParams,
  parsePagination,
} from '@/features/paginate'
import {
  SEARCH_TITLE,
  SearchBackButton,
  SearchPageField,
  SearchSummary,
} from '@/features/searchProducts'
import { Wrapper } from '@/shared/ui'
import { ProductList } from '@/widgets/product'

import styles from './styles.module.scss'

export const metadata: Metadata = {
  title: SEARCH_TITLE,
  robots: { index: false },
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<
    { q?: string | string[]; view?: 'grid' | 'list' } & PaginationSearchParams
  >
}) {
  const { q, view = 'grid', ...query } = (await searchParams) ?? {}
  const searchQuery = typeof q === 'string' ? q.trim() : ''
  const pagination = parsePagination(query)
  const { data: products, count } = searchQuery
    ? await productsApi.searchItems({ q: searchQuery, ...pagination })
    : { data: [], count: 0 }

  if (count && pagination.page > getTotalPages(count, pagination.limit)) {
    notFound()
  }

  return (
    <div className={styles.page}>
      <Wrapper className={styles.hero}>
        <section className={styles.search}>
          <div className={styles.field}>
            <SearchBackButton />
            <SearchPageField query={searchQuery} />
          </div>

          <SearchSummary query={searchQuery} count={count} />
        </section>
      </Wrapper>

      {!!count && (
        <ProductList
          products={products}
          currentView={view}
          page={pagination.page}
          limit={pagination.limit}
          count={count}
        />
      )}
    </div>
  )
}
