import { useEffect, useRef, useState } from 'react'
import { Maximize, Minimize, Moon, Sun } from 'lucide-react'
import { scenes } from '../presentation/registry'
import { usePresentation } from '../presentation/usePresentation'
import type { useFullscreen } from '../presentation/useFullscreen'

export function TopNavigation({ fullscreen }: { fullscreen: ReturnType<typeof useFullscreen> }) {
  const { state, dispatch } = usePresentation()
  const [open, setOpen] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const mobile = useRef<HTMLDivElement>(null)

  function close() {
    setOpen(false)
    trigger.current?.focus()
  }

  useEffect(() => {
    if (!open) return
    function outside(event: PointerEvent) {
      if (event.target instanceof Node && !mobile.current?.contains(event.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', outside)
    return () => document.removeEventListener('pointerdown', outside)
  }, [open])

  function links(mobileMenu = false) {
    return scenes.map(scene => <a key={scene.id} href={'#' + scene.id}
      aria-current={state.page === scene.id ? 'page' : undefined}
      onClick={event => {
        if (event.metaKey || event.altKey || event.ctrlKey || event.shiftKey) return
        event.preventDefault()
        dispatch({ type: 'navigate', page: scene.id })
        if (mobileMenu) close()
      }}>{scene.label}</a>)
  }

  const themeLabel = state.theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
  const fullscreenLabel = fullscreen.active ? 'Exit fullscreen' : 'Enter fullscreen'
  const ThemeIcon = state.theme === 'dark' ? Sun : Moon
  const FullscreenIcon = fullscreen.active ? Minimize : Maximize
  return <header className="header">
    <div className="brand">
      <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="m6 11 4-5m-3 8 10-2m-4 6 5-5" />
        <circle cx="5" cy="13" r="2" /><circle cx="11" cy="4" r="2" />
        <circle cx="19" cy="11" r="2" /><circle cx="11.5" cy="19.5" r="2" />
      </svg>
      AI in Testing
    </div>
    <nav className="desktop-nav" aria-label="Presentation pages">{links()}</nav>
    <div className="mobile-nav" ref={mobile} onKeyDown={event => {
      if (open && event.key === 'Escape') {
        event.preventDefault()
        event.stopPropagation()
        close()
      }
    }} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
    }}>
      <button ref={trigger} type="button" aria-expanded={open} aria-controls="mobile-pages"
        onClick={() => setOpen(!open)}>Pages</button>
      <nav id="mobile-pages" className="mobile-pages" aria-label="Presentation pages" hidden={!open}>{links(true)}</nav>
    </div>
    <div className="header-tools">
      <button type="button" aria-label={themeLabel} title={themeLabel}
        onClick={() => dispatch({ type: 'theme' })}><ThemeIcon size={18} aria-hidden="true" /></button>
      <button type="button" aria-label={fullscreenLabel} title={fullscreenLabel}
        onClick={fullscreen.toggle}><FullscreenIcon size={18} aria-hidden="true" /></button>
    </div>
  </header>
}
