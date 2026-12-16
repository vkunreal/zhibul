import cn from 'classnames'
import Image from 'next/image'
import Link from 'next/link'
import { FC } from 'react'

import { LogoProps } from './interfaces'
import styles from './styles.module.scss'

export const Logo: FC<LogoProps> = ({ className }) => {
  return (
    <Link href="/" className={cn(styles.logo, className)} aria-label="ZHBL">
      <Image
        className={styles.image}
        width={135}
        height={55}
        src="/logo.avif"
        alt="ZHBL"
        priority
      />
    </Link>
  )
}
