import cn from 'classnames'
import Link from 'next/link'
import { FC } from 'react'

import { Icon } from '@/shared/ui'

import { CATALOG_LABEL } from '../../constants'

import { CatalogLinkProps } from './interfaces'
import styles from './styles.module.scss'

export const CatalogLink: FC<CatalogLinkProps> = ({ className }) => {
  return (
    <Link href="/katalog" className={cn(styles.catalog, className)}>
      <Icon name="menu" width={24} height={24} />
      {CATALOG_LABEL}
    </Link>
  )
}
