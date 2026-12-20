import { PresentationShell } from '../components/PresentationShell'
import { PresentationProvider } from '../presentation/PresentationProvider'

export function App() {
  return <PresentationProvider><PresentationShell /></PresentationProvider>
}
