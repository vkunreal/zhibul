const API = process.env.NEXT_PUBLIC_API_URL ?? ''

export const apiGet = async <T>(
  url: string,
  revalidate: number = 600,
  init: RequestInit = {},
) => {
  try {
    const response = await fetch(`${API}${url}`, {
      cache: 'force-cache',
      next: { revalidate },
      ...init,
    }).then((res) => res.json())

    return response as T
  } catch (e) {
    // Отменённый запрос — не ошибка сети: его отменили, потому что он уже не нужен.
    if (init.signal?.aborted) return

    console.error('NETWORK ERROR: ', url, e)
  }
}

export const apiPost = async <T, Body>(url: string, body: Body) => {
  try {
    const response = await fetch(`${API}${url}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    }).then((res) => res.json())

    return response as T
  } catch (e) {
    console.error('NETWORK ERROR: ', url, e)
    return { status: false }
  }
}
