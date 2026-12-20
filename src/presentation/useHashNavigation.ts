import { useLayoutEffect, type Dispatch } from 'react'
import { pageFromHash, type Page } from './registry'
import type { Action } from './types'

export function useHashNavigation(page: Page, dispatch: Dispatch<Action>) {
  useLayoutEffect(() => {
    function restorePage() {
      const page = pageFromHash(location.hash)
      if (location.hash !== '#' + page) history.replaceState(null, '', '#' + page)
      dispatch({ type: 'navigate', page })
    }
    if (!history.state?.presentation) history.replaceState({ presentation: true }, '', '#' + pageFromHash(location.hash))
    window.addEventListener('hashchange', restorePage)
    return () => window.removeEventListener('hashchange', restorePage)
  }, [dispatch])

  useLayoutEffect(() => {
    if (location.hash !== '#' + page) history.pushState({ presentation: true }, '', '#' + page)
  }, [page])
}
