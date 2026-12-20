import { useEffect, useState } from 'react'
import { parseDemoUrl, readDemoUrl, storeDemoUrl } from './demoUrl'

type ConfigurationMode = 'settings' | 'launch'
type SavedDestination = { url: string | null; inMemory: boolean }

function getInitialDestination(): SavedDestination {
  try {
    return { url: readDemoUrl(), inMemory: false }
  } catch {
    return { url: null, inMemory: true }
  }
}

export function useDemoClosing() {
  const [celebrating, setCelebrating] = useState(false)
  const [configuration, setConfiguration] = useState<ConfigurationMode | null>(null)
  const [destination, setDestination] = useState(getInitialDestination)
  const [notice, setNotice] = useState('')
  useEffect(() => {
    if (!notice) return
    const timer = window.setTimeout(() => setNotice(''), 3800)
    return () => window.clearTimeout(timer)
  }, [notice])

  function currentDestination() {
    if (!destination.inMemory) {
      try { return readDemoUrl() } catch { /* The current tab can still use its in-memory value. */ }
    }
    return parseDemoUrl(destination.url)
  }

  function configure(mode: ConfigurationMode) {
    setDestination(current => ({ ...current, url: currentDestination() }))
    setConfiguration(mode)
  }

  function openUrl(url: string) {
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  function openDemo() {
    const url = currentDestination()
    if (url) openUrl(url)
    else configure('launch')
  }

  function saveDestination(url: string | null, launch = false) {
    let inMemory = false
    try { storeDemoUrl(url) } catch { inMemory = true }
    setDestination({ url, inMemory })
    setConfiguration(null)
    setNotice(url
      ? inMemory ? 'URL saved for this page visit. It will be lost on refresh.' : 'Live demo URL saved for this tab.'
      : inMemory ? 'URL cleared for this page visit. Browser storage is unavailable.' : 'Live demo URL cleared.')
    if (launch && url) {
      const verified = parseDemoUrl(url)
      if (verified) openUrl(verified)
    }
  }

  return {
    celebrating, configuration, destination: destination.url, notice,
    finish: () => setCelebrating(true),
    closeCelebration: () => setCelebrating(false),
    configure, closeConfiguration: () => setConfiguration(null), openDemo, saveDestination,
  }
}
