import { useLayoutEffect } from 'react'
import { usePresentation } from './usePresentation'

export function useKeyboard(exitFullscreen: () => Promise<void>, options: {
  closingDialogOpen: boolean; configurationOpen: boolean; configureDemo: () => void
}) {
  const { state, dispatch } = usePresentation()
  const { closingDialogOpen, configurationOpen, configureDemo } = options
  useLayoutEffect(() => {
    function handle(event: KeyboardEvent) {
      if (state.shieldExplorer || state.overlay || event.defaultPrevented || event.repeat || event.isComposing ||
          event.altKey || event.ctrlKey || event.metaKey) return
      const target = event.target
      if (target instanceof Element && target.closest('input, select, textarea, [contenteditable], [role="menu"]')) return
      if (!configurationOpen && event.shiftKey && event.key.toLowerCase() === 'd') {
        event.preventDefault()
        configureDemo()
        return
      }
      if (closingDialogOpen || configurationOpen || event.shiftKey) return
      if (event.key === 'Escape' && document.fullscreenElement) {
        void exitFullscreen()
        return
      }
      if (event.code === 'Space' && target instanceof Element && target.closest('button, a, summary, [role="button"]')) return
      const type = event.key === 'ArrowRight' ? 'next'
        : event.key === 'ArrowLeft' ? 'previous'
        : event.code === 'Space' ? 'toggle' : null
      if (!type) return
      event.preventDefault()
      dispatch({ type })
    }
    window.addEventListener('keydown', handle)
    return () => window.removeEventListener('keydown', handle)
  }, [state.shieldExplorer, state.overlay, dispatch, exitFullscreen, closingDialogOpen, configurationOpen, configureDemo])
}
