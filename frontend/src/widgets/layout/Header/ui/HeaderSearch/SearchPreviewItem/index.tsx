import Image from 'next/image'
import Link from 'next/link'
import { FC } from 'react'

import { SearchPreviewItemProps } from './interfaces'
import styles from './styles.module.scss'

export const SearchPreviewItem: FC<SearchPreviewItemProps> = ({
  product,
  onSelect,
}) => {
  const { name, category_url, url, display_price, images } = product
  const image = images.find(({ is_main }) => is_main) ?? images[0]

  return (
    <Link
      href={`/menu/${category_url}/${url}`}
      className={styles.item}
      onClick={onSelect}
    >
      <span className={styles.image}>
        {image?.src && (
          <Image src={image.src} alt="" width={48} height={48} sizes="48px" />
        )}
      </span>

      <span
        className={styles.name}
        dangerouslySetInnerHTML={{ __html: name }}
      />

      {display_price && (
        <span className={styles.price}>{display_price}</span>
      )}
    </Link>
  )
}
