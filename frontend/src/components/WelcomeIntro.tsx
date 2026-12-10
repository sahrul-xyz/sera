import { createContext, useContext, useEffect, useState } from 'react'
import { useReducedMotion } from 'motion/react'

const KEY = 'sera:welcome-intro'

export const IntroContext = createContext(true)

export function useIntroReady() {
  return useContext(IntroContext)
}

function alreadyShown() {
  try {
    return sessionStorage.getItem(KEY) !== null
  } catch {
    return false
  }
}

export function useWelcomeIntro() {
  const reduceMotion = useReducedMotion()
  const [visible, setVisible] = useState(() => !reduceMotion && !alreadyShown())
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    try {
      sessionStorage.setItem(KEY, '1')
    } catch {
      // Storage blocked: still show once per load.
    }
    if (!visible) return
    const fade = setTimeout(() => setLeaving(true), 900)
    const done = setTimeout(() => setVisible(false), 1200)
    return () => {
      clearTimeout(fade)
      clearTimeout(done)
    }
    // Run once per mount; `visible` is the initial decision.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (reduceMotion) setVisible(false)
  }, [reduceMotion])

  return { visible, leaving }
}

export default function WelcomeIntro({ visible, leaving }: { visible: boolean; leaving: boolean }) {
  if (!visible) return null

  return (
    <div
      className={`fixed inset-0 z-[60] grid place-items-center bg-ink transition-opacity duration-300 ${
        leaving ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
      aria-hidden="true"
    >
      <img src="/sera-logo.svg" alt="" className="intro-logo h-9 w-auto" style={{ filter: 'invert(1)' }} />
    </div>
  )
}
