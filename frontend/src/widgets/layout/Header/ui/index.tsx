import { FC } from 'react'

import { FeedbackButton } from '@/features/sendFeedback'
import { useVariables } from '@/shared/api'
import { Wrapper } from '@/shared/ui'

import { CatalogLink } from './CatalogLink'
import { HeaderSearch } from './HeaderSearch'
import { Logo } from './Logo'
import styles from './styles.module.scss'
import { TopBar } from './TopBar'

export const Header: FC = async () => {
  const { variable } = await useVariables()

  return (
    <>
      <TopBar
        salesPhone={variable('phone_sales')}
        servicesPhone={variable('phone_services')}
        email={variable('email')}
      />

      <Wrapper className={styles.wrapper}>
        <header className={styles.header}>
          <Logo className={styles.logo} />
          <CatalogLink className={styles.catalog} />
          <HeaderSearch className={styles.search} />

          <div className={styles.feedback}>
            <FeedbackButton />
          </div>
        </header>
      </Wrapper>
    </>
  )
}
