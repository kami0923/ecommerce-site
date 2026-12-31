import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Navbar } from '@/components/common/Navbar'
import { Footer } from '@/components/common/Footer'

const BRAND = 'Hoorain’s Collection'

const titles: Record<string, string> = {
  '/': `${BRAND} | Home-based fashion business for women`,
  '/about': `About | ${BRAND}`,
  '/shop': `Opportunities | ${BRAND}`,
  '/contact': `Contact | ${BRAND}`,
}

export const Layout = () => {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = titles[pathname] ?? `Page not found | ${BRAND}`
  }, [pathname])

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <div className="flex-1">
        <Outlet />
      </div>
      <Footer />
    </div>
  )
}
