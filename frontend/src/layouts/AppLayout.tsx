import { Outlet } from 'react-router'
import PageTransition from '@/components/PageTransition'

export default function AppLayout() {
  return <PageTransition><Outlet /></PageTransition>
}
