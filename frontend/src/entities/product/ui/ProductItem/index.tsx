import cn from 'classnames'
import Link from 'next/link'
import { FC, memo, useMemo } from 'react'

import { Button, ButtonLink, FlexImage, Typography } from '@/shared/ui'

import { Product } from '../../model'

import { ProductOption } from './Option'
import styles from './styles.module.scss'

interface ProductItemProps {
  product: Product
  isWide: boolean
}

export const ProductItem: FC<ProductItemProps> = memo(
  ({ product, isWide = false }) => {
    const { name, brand, manufacturer, category_url, url, display_price } =
      product

    const productImage = useMemo(
      () => product.images.find((im) => im.is_main) || product.images[0],
      [product],
    )

    const productOptions = useMemo(
      () =>
        product.menuOptions
          .filter((op) => !op.is_dropdown)
          .sort((a, b) => (a.position < b.position ? -1 : 1)) ?? [],
      [product],
    )

    if (!productImage?.src) {
      return null
    }

    const productHref = `/menu/${category_url}/${url}`

    return (
      <article
        className={cn(styles.product, {
          [styles.wide]: isWide,
        })}
      >
        <Link href={productHref} className={styles.productImage}>
          <FlexImage src={productImage.src} alt={name} />
        </Link>

        <div className={styles.productBody}>
          <div className={styles.productInfo}>
            <Typography tag="h2" size="sm">
              <Link href={productHref} className={styles.productName}>
                <span dangerouslySetInnerHTML={{ __html: name }} />
              </Link>
            </Typography>

            {brand && <ProductOption name="Бренд" value={brand} />}

            {manufacturer && (
              <ProductOption name="Страна производитель" value={manufacturer} />
            )}

            {productOptions.map(({ id, name, value, is_dropdown }) => (
              <ProductOption
                key={id}
                name={name}
                value={value}
                isDropdown={!!is_dropdown}
              />
            ))}
          </div>

          <div className={styles.productButtons}>
            <ButtonLink
              href={productHref}
              className={styles.productButton}
              size="small"
              uppercase
            >
              Подробнее
            </ButtonLink>

            <Button
              className={styles.productButton}
              size="small"
              variant="white"
              uppercase
            >
              {display_price}
            </Button>
          </div>
        </div>
      </article>
    )
  },
)

ProductItem.displayName = 'Product'
