'use client'

import { useRouter } from 'next/navigation'
import { FC } from 'react'

import { Icon } from '@/shared/ui'

import { BACK_LABEL } from '../../constants'
import { getSearchReturn } from '../../lib'

import styles from './styles.module.scss'

// router.back() не подходит: пагинация и переключение вида добавляют записи
// в историю, и «Назад» вёл бы на предыдущую страницу результатов.
export const SearchBackButton: FC = () => {
  const router = useRouter()

  return (
    <button
      type="button"
      className={styles.back}
      aria-label={BACK_LABEL}
      title={BACK_LABEL}
      onClick={() => router.push(getSearchReturn())}
    >
      <Icon name="arrow-back" width={24} height={24} />
    </button>
  )
}
