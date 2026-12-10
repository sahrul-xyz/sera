import { ReactLenis } from 'lenis/react'
import type { ReactNode } from 'react'
import { useReducedMotion } from 'motion/react'

export default function LenisProvider({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion()
  return <ReactLenis root options={{ lerp: 0.1, duration: 1.1, smoothWheel: !reduceMotion }}>{children}</ReactLenis>
}
