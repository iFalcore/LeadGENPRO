import { useEffect, useState } from 'react'
const KEY = 'lgp.theme'
export default function useDarkMode() {
  const [enabled, setEnabled] = useState(() => {
    const saved = localStorage.getItem(KEY)
    if (saved === 'dark') return true
    if (saved === 'light') return false
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
  })
  useEffect(() => {
    const root = document.documentElement
    if (enabled) { root.classList.add('dark'); localStorage.setItem(KEY, 'dark') }
    else { root.classList.remove('dark'); localStorage.setItem(KEY, 'light') }
  }, [enabled])
  return [enabled, setEnabled]
}
