import { Outlet } from 'react-router-dom'
import { Header } from './Header'
import { StatusBar } from './StatusBar'
import { Footer } from './Footer'
import { MobileOrderBar } from './MobileOrderBar'

export function RootLayout() {
  return (
    <div className="bg-coal flex min-h-screen flex-col">
      <a
        href="#main"
        className="bg-ember text-coal focus:top-2 focus:left-2 fixed -top-20 left-2 z-50 rounded-md px-4 py-2 font-body text-sm font-semibold focus:outline-none"
      >
        Skip to content
      </a>
      <Header />
      <StatusBar />
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <MobileOrderBar />
    </div>
  )
}
