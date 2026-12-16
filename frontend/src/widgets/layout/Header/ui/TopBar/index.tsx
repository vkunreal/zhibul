import Link from 'next/link'
import { FC } from 'react'

import { Icon, Wrapper } from '@/shared/ui'

import { CITY, HEADER_LINKS } from '../../constants'

import { TopBarProps } from './interfaces'
import { PhoneContacts } from './PhoneContacts'
import styles from './styles.module.scss'

export const TopBar: FC<TopBarProps> = ({
  salesPhone,
  servicesPhone,
  email,
}) => {
  return (
    <Wrapper className={styles.wrapper}>
      <div className={styles.bar}>
        <Link href="/dostavka" className={styles.city}>
          <Icon name="geopin" width={11} height={16} />
          {CITY}
        </Link>

        <nav className={styles.links}>
          {HEADER_LINKS.map(({ title, url }) => (
            <Link key={url} href={url} className={styles.link}>
              {title}
            </Link>
          ))}
        </nav>

        <PhoneContacts
          salesPhone={salesPhone}
          servicesPhone={servicesPhone}
          email={email}
        />
      </div>
    </Wrapper>
  )
}
