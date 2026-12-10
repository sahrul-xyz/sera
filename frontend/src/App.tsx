import { LazyMotion, domAnimation } from 'motion/react'
import { RouterProvider } from 'react-router'
import LenisProvider from './components/LenisProvider'
import { router } from './routes'

export default function App() {
  return <LazyMotion features={domAnimation}><LenisProvider><RouterProvider router={router} /></LenisProvider></LazyMotion>
}
