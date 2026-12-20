import { useState } from 'react'
import { parseDemoUrl } from './demoUrl'
import { useDemoDialog } from './useDemoDialog'

export function DemoConfiguration({ initialUrl, fromLaunch, onClose, onSave }: {
  initialUrl: string | null; fromLaunch: boolean; onClose: () => void
  onSave: (url: string | null, launch?: boolean) => void
}) {
  const dialog = useDemoDialog()
  const [value, setValue] = useState(initialUrl ?? '')
  const [error, setError] = useState('')
  return <dialog className="demo-config" ref={dialog} aria-labelledby="demo-config-title"
    onCancel={event => { event.preventDefault(); onClose() }}>
    <form noValidate onSubmit={event => {
      event.preventDefault()
      const url = parseDemoUrl(value)
      if (!url) {
        setError('Enter a valid HTTPS URL without credentials or secret parameters.')
        return
      }
      onSave(url, fromLaunch)
    }}>
      <h2 id="demo-config-title">Configure Live Demo</h2>
      {fromLaunch && <p>Please configure the live demo URL to continue.</p>}
      <label htmlFor="demo-url">Live Demo URL</label>
      <input id="demo-url" type="url" value={value} autoComplete="off" spellCheck={false} data-initial-focus
        placeholder="https://<EC2-IP>" aria-invalid={Boolean(error)}
        aria-describedby={error ? 'demo-url-help demo-url-error' : 'demo-url-help'}
        onChange={event => { setValue(event.target.value); setError('') }} />
      <p id="demo-url-help">Use an HTTPS address reachable from this browser. Public and private IPv4 addresses are supported.</p>
      {error && <p id="demo-url-error" role="alert">{error}</p>}
      <div className="demo-config-actions">
        <button type="button" onClick={() => onSave(null)}>Clear URL</button>
        <button type="button" onClick={onClose}>Cancel</button>
        <button type="submit" className="demo-primary">{fromLaunch ? 'Save and open' : 'Save'}</button>
      </div>
    </form>
  </dialog>
}
