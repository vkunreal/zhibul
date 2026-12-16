import Link from 'next/link'
import { FC } from 'react'

import { ButtonLink, FlexImage } from '@/shared/ui'
import { getDate } from '@/shared/utils'

import { NewsItemProps } from './interfaces'
import styles from './styles.module.scss'

export const NewsItem: FC<NewsItemProps> = ({ item }) => {
  const href = `/news/${item.url}`

  return (
    <div className={styles.item}>
      <Link href={href} className={styles.media}>
        <FlexImage src={item.media[0].src} alt={item.title} />
      </Link>

      <div className={styles.content}>
        <div className={styles.info}>
          <h2 className={styles.title}>
            <Link href={href}>{item.title}</Link>
          </h2>

          <time className={styles.time}>{getDate(item.date)}</time>

          <p
            className={styles.description}
            dangerouslySetInnerHTML={{ __html: item.short_text }}
          />
        </div>

        <div>
          <ButtonLink href={href} size="small" uppercase>
            Подробнее
          </ButtonLink>
        </div>
      </div>
    </div>
  )
}
