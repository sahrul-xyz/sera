import { Outlet, useLocation } from 'react-router'
import Footer from '@/components/Footer'
import Navbar from '@/components/Navbar'
import ScrollManager from '@/components/ScrollManager'
import WelcomeIntro, { IntroContext, useWelcomeIntro } from '@/components/WelcomeIntro'

export default function PublicLayout() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const { visible, leaving } = useWelcomeIntro()

  return (
    <div className="flex min-h-screen flex-col bg-page text-ink">
      <WelcomeIntro visible={visible} leaving={leaving} />
      <IntroContext.Provider value={!visible}>
        <div className="contents" inert={visible ? true : undefined}>
          <ScrollManager />
          <Navbar mode={isHome ? 'auto' : 'solid'} />
          <main className="flex-1">
            <Outlet />
          </main>
          <Footer />
        </div>
      </IntroContext.Provider>
    </div>
  )
}
