"use client"

import { usePathname } from "next/navigation"
import Navbar from "./Navbar"
import Footer from "./Footer"

export default function ConditionalLayout({ children }) {
  const pathname = usePathname()
  
  // Don't show Navbar and Footer on admin pages
  const isAdminPage = pathname?.startsWith('/admin')
  
  if (isAdminPage) {
    return <>{children}</>
  }
  
  return (
    <>
      <Navbar/>
      {children}
      <Footer/>
    </>
  )
}

