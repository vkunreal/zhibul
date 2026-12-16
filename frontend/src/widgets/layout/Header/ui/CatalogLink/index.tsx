'use client'

import cn from 'classnames'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { FC, MouseEvent, useEffect, useRef } from 'react'

import { Icon } from '@/shared/ui'

import { CATALOG_LABEL, CATALOG_PATH } from '../../constants'

import { CatalogLinkProps } from './interfaces'
import styles from './styles.module.scss'

const getCurrentUrl = () => `${window.location.pathname}${window.location.search}`

// Повторное нажатие в открытом каталоге возвращает на страницу, с которой в него пришли.
// router.back() не подходит: при прямом заходе на /katalog истории нет.
export const CatalogLink: FC<CatalogLinkProps> = ({ className }) => {
  const router = useRouter()
  const pathname = usePathname()
  const returnUrl = useRef('/')
  const isOpen = pathname === CATALOG_PATH

  // Переход в каталог не только через шапку, например по хлебным крошкам.
  useEffect(() => {
    if (!isOpen) returnUrl.current = getCurrentUrl()
  }, [isOpen, pathname])

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (isOpen) {
      event.preventDefault()
      router.push(returnUrl.current)
      return
    }

    // Query (?page=3) меняется без смены pathname, эффект этого не видит.
    returnUrl.current = getCurrentUrl()
  }

  return (
    <Link
      href={CATALOG_PATH}
      className={cn(styles.catalog, className)}
      aria-current={isOpen ? 'page' : undefined}
      onClick={handleClick}
    >
      <Icon name="menu" width={24} height={24} />
      {CATALOG_LABEL}
    </Link>
  )
}
