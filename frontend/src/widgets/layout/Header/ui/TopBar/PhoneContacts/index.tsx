'use client'

import cn from 'classnames'
import { FC, useEffect, useId, useRef, useState } from 'react'

import { Icon } from '@/shared/ui'

import { getPhoneContacts } from '../../../constants'
import { PhoneContactsProps } from './interfaces'
import styles from './styles.module.scss'

export const PhoneContacts: FC<PhoneContactsProps> = ({
  salesPhone,
  servicesPhone,
  email,
}) => {
  const rootRef = useRef<HTMLDivElement>(null)
  const popupId = useId()
  const [isOpen, setIsOpen] = useState(false)

  const contacts = getPhoneContacts(salesPhone, servicesPhone, email)
  const trigger = contacts[0]

  useEffect(() => {
    if (!isOpen) return

    const closeOnOutsideClick = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setIsOpen(false)
    }

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
    }

    const closeOnScroll = () => setIsOpen(false)

    document.addEventListener('mousedown', closeOnOutsideClick)
    document.addEventListener('keydown', closeOnEscape)
    window.addEventListener('scroll', closeOnScroll, true)

    return () => {
      document.removeEventListener('mousedown', closeOnOutsideClick)
      document.removeEventListener('keydown', closeOnEscape)
      window.removeEventListener('scroll', closeOnScroll, true)
    }
  }, [isOpen])

  if (!trigger) return null

  return (
    <div ref={rootRef} className={styles.root}>
      <button
        type="button"
        className={styles.trigger}
        aria-expanded={isOpen}
        aria-controls={popupId}
        onClick={() => setIsOpen((open) => !open)}
      >
        <Icon name={trigger.icon} width={14} height={14} />
        {trigger.value}
        <span className={cn(styles.caret, { [styles.open]: isOpen })} />
      </button>

      {isOpen && (
        <div
          id={popupId}
          className={styles.popup}
          role="dialog"
          aria-label="Контакты"
        >
          {contacts.map(({ key, label, value, href, icon }) => (
            <a
              key={key}
              className={styles.contact}
              href={href}
              onClick={() => setIsOpen(false)}
            >
              <Icon name={icon} width={16} height={16} />
              <span className={styles.contactInfo}>
                <span className={styles.label}>{label}</span>
                <span className={styles.value}>{value}</span>
              </span>
            </a>
          ))}
        </div>
      )}
    </div>
  )
}
