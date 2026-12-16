import { InputHTMLAttributes } from 'react'

export interface SearchInputProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'size' | 'onSubmit' | 'type'
> {
  size?: 'medium' | 'large'
  isLoading?: boolean
  onSubmit?: () => void
  formClassName?: string
}
