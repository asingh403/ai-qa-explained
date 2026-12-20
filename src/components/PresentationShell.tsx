import { useFullscreen } from '../presentation/useFullscreen'
import { useKeyboard } from '../presentation/useKeyboard'
import { DeepDiveDialog } from './DeepDiveDialog'
import { PresentationControls } from './PresentationControls'
import { PresentationStage } from './PresentationStage'
import { TopNavigation } from './TopNavigation'
import { CelebrationDialog } from '../scenes/demo/CelebrationDialog'
import { DemoConfiguration } from '../scenes/demo/DemoConfiguration'
import { useDemoClosing } from '../scenes/demo/useDemoClosing'
import { usePresentation } from '../presentation/usePresentation'

export function PresentationShell() {
  const fullscreen = useFullscreen()
  const { dispatch } = usePresentation()
  const closing = useDemoClosing()
  useKeyboard(fullscreen.toggle, {
    closingDialogOpen: closing.celebrating,
    configurationOpen: closing.configuration !== null,
    configureDemo: () => {
      dispatch({ type: 'pause' })
      closing.configure('settings')
    },
  })
  return <div className="shell">
    <TopNavigation fullscreen={fullscreen} />
    {fullscreen.message && <p className="fullscreen-message" role="status">{fullscreen.message}</p>}
    <PresentationStage />
    <PresentationControls finish={closing.finish} />
    <DeepDiveDialog />
    {closing.celebrating && <CelebrationDialog close={closing.closeCelebration}
      openDemo={closing.openDemo} notice={closing.notice} />}
    {closing.configuration && <DemoConfiguration initialUrl={closing.destination}
      fromLaunch={closing.configuration === 'launch'} onClose={closing.closeConfiguration}
      onSave={closing.saveDestination} />}
    {!closing.celebrating && <p className="demo-notice" role="status">{closing.notice}</p>}
  </div>
}
