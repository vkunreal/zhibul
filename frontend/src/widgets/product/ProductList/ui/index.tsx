import cn from 'classnames'
import { FC } from 'react'

import { ProductItem } from '@/entities/product'
import { Pagination } from '@/features/paginate'
import { ViewToggleBlock } from '@/features/toggleView'
import { Wrapper } from '@/shared/ui'

import { ProductListProps } from './interfaces'
import styles from './styles.module.scss'

export const ProductList: FC<ProductListProps> = ({
  products,
  currentView,
  page,
  limit,
  count,
}) => {
  // Порядок как пришёл с бэкенда (sort_mode категории).
  const items = products ?? []

  return (
    <Wrapper>
      <ViewToggleBlock />

      <section
        className={cn(styles.itemList, {
          [styles.list]: currentView === 'list',
        })}
      >
        {!!items.length &&
          items.map((product) => (
            <ProductItem
              key={product.id}
              product={product}
              isWide={currentView === 'list'}
            />
          ))}
      </section>

      <Pagination page={page} limit={limit} count={count} />
    </Wrapper>
  )
}
