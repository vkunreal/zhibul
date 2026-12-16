import { FC } from 'react'

import { pluralize } from '@/shared/utils'

import {
  EMPTY_QUERY_LABEL,
  FOUND_LABEL,
  NOTHING_FOUND_HINT,
  NOTHING_FOUND_LABEL,
  PRODUCT_FORMS,
} from '../../constants'

import { SearchSummaryProps } from './interfaces'
import styles from './styles.module.scss'

export const SearchSummary: FC<SearchSummaryProps> = ({ query, count }) => {
  if (!query) {
    return (
      <p className={styles.summary} aria-live="polite">
        {EMPTY_QUERY_LABEL}
      </p>
    )
  }

  if (!count) {
    return (
      <div className={styles.empty} aria-live="polite">
        <p className={styles.emptyTitle}>
          {NOTHING_FOUND_LABEL} <span className={styles.query}>«{query}»</span>
        </p>
        <p className={styles.summary}>{NOTHING_FOUND_HINT}</p>
      </div>
    )
  }

  return (
    <p className={styles.summary} aria-live="polite">
      {FOUND_LABEL} <span className={styles.count}>{count}</span>{' '}
      {pluralize(count, PRODUCT_FORMS)} по запросу{' '}
      <span className={styles.query}>«{query}»</span>
    </p>
  )
}
