import { useEffect, useState } from 'react'

export function useFullscreen() {
  const [active, setActive] = useState(Boolean(document.fullscreenElement))
  const [message, setMessage] = useState('')
  useEffect(() => {
    const sync = () => setActive(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', sync)
    return () => document.removeEventListener('fullscreenchange', sync)
  }, [])

  async function toggle() {
    setMessage('')
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else if (document.fullscreenEnabled && document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen()
      } else setMessage('Fullscreen is unavailable. The presentation can continue in this window.')
    } catch {
      setMessage('The browser declined fullscreen. The presentation can continue in this window.')
    }
  }

  return { active, message, toggle }
}
