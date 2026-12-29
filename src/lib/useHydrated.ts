'use client'

import { useEffect, useState } from 'react'

/** يعود true بعد أول تحميل في المتصفح، لتفادي اختلاف HTML بين الخادم والعميل
 *  عند قراءة السلة والطلبات من التخزين المحلي. */
export function useHydrated() {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  return ready
}
