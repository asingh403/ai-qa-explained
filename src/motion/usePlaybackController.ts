import { useLayoutEffect, useRef, type Dispatch } from 'react'
import gsap from 'gsap'
import type { Action } from '../presentation/types'

export function usePlaybackController(revision: number, playing: boolean, dispatch: Dispatch<Action>, seconds = 3) {
  const timer = useRef<gsap.core.Tween | null>(null)
  useLayoutEffect(() => {
    const delay = gsap.delayedCall(seconds, () => dispatch({ type: 'auto', revision })).pause()
    timer.current = delay
    return () => { delay.kill() }
  }, [revision, dispatch, seconds])

  useLayoutEffect(() => {
    timer.current?.paused(!playing)
  }, [revision, playing, seconds])
}
