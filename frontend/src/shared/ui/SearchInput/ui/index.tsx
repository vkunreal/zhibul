'use client'

import cn from 'classnames'
import { FC, FormEvent } from 'react'

import { Icon } from '../../Icon'
import { Loader } from '../../Loader'
import { SearchInputProps } from '../interfaces'

import styles from './styles.module.scss'

export const SearchInput: FC<SearchInputProps> = ({
  size = 'medium',
  isLoading = false,
  onSubmit,
  formClassName,
  className,
  placeholder = 'Поиск товаров',
  ...rest
}) => {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSubmit?.()
  }

  return (
    <form
      role="search"
      className={cn(styles.form, styles[size], formClassName)}
      onSubmit={handleSubmit}
    >
      <input
        type="search"
        className={cn(styles.input, className)}
        placeholder={placeholder}
        autoComplete="off"
        enterKeyHint="search"
        {...rest}
      />

      <button type="submit" className={styles.button} aria-label="Найти">
        {isLoading ? (
          <Loader size={20} sx={{ color: '#fff' }} />
        ) : (
          <Icon name="search" width={24} height={24} />
        )}
      </button>
    </form>
  )
}
