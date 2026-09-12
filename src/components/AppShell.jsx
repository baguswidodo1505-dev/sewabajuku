import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './Navbar.jsx'
import BottomNavigation from './BottomNavigation.jsx'
import Footer from './Footer.jsx'
import ToastContainer from './ToastContainer.jsx'

export default function AppShell() {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <Navbar />
      <main className="flex-1 pb-24 lg:pb-0">
        <Outlet />
      </main>
      <Footer />
      <BottomNavigation />
      <ToastContainer />
    </div>
  )
}
