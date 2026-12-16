export const CITY = 'Минск'

type HeaderContact = {
  key: string
  label: string
  value: string
  href: string
  icon: string
}

/** В список попадают только заполненные контакты. Пустой список — шапка без номера и попапа. */
export const getPhoneContacts = (
  salesPhone?: string,
  servicesPhone?: string,
  email?: string,
): HeaderContact[] => {
  const contacts: HeaderContact[] = []

  if (salesPhone) {
    contacts.push({
      key: 'sales',
      label: 'Телефон продаж',
      value: salesPhone,
      href: `tel:${salesPhone}`,
      icon: 'phone',
    })
  }

  if (servicesPhone) {
    contacts.push({
      key: 'services',
      label: 'Телефон услуг',
      value: servicesPhone,
      href: `tel:${servicesPhone}`,
      icon: 'phone',
    })
  }

  if (email) {
    contacts.push({
      key: 'email',
      label: 'Эл. почта',
      value: email,
      href: `mailto:${email}`,
      icon: 'email',
    })
  }

  return contacts
}

export const HEADER_LINKS = [
  { title: 'О компании', url: '/' },
  { title: 'Доставка', url: '/dostavka' },
  { title: 'Услуги', url: '/uslugi' },
  { title: 'Новости', url: '/news' },
  { title: 'Контакты', url: '/contacts' },
]

export const CATALOG_LABEL = 'Каталог'
export const CATALOG_PATH = '/katalog'

/** Сколько товаров показывать в выпадающем списке под поиском. */
export const SEARCH_PREVIEW_LIMIT = 6

export const SHOW_MORE_LABEL = 'Показать ещё'
export const NOTHING_FOUND_LABEL = 'Ничего не найдено'
