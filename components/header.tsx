"use client"
import Link from "next/link"
import Image from "next/image"
import {Button} from "@/components/ui/button"
import {useState, useCallback, memo, useEffect} from "react"
import {useSmoothScroll} from "@/hooks/useSmoothScroll"

interface NavLink {
  href: string
  label: string
}

const NAV_LINKS: readonly NavLink[] = [
  {href: "#home", label: "Home"},
  {href: "#features", label: "Features"},
  {href: "#about", label: "About us"},
] as const

export const Header = memo(function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const {scrollToSection} = useSmoothScroll()

  useEffect(() => {
    let rafId: number

    const handleScroll = () => {
      if (rafId) return
      rafId = requestAnimationFrame(() => {
        setIsScrolled(window.scrollY > 0)
        rafId = 0
      })
    }

    window.addEventListener("scroll", handleScroll, {passive: true})
    return () => {
      window.removeEventListener("scroll", handleScroll)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])

  const toggleMobileMenu = useCallback(() => {
    setIsMobileMenuOpen((prev) => !prev)
  }, [])

  const closeMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false)
  }, [])

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      scrollToSection(e, href)
      closeMobileMenu()
    },
    [scrollToSection, closeMobileMenu]
  )

  return (
    <header
      className={`sticky top-0 z-50 px-3 backdrop-blur-xl transition-height duration-300 ease-in-out md:px-4 lg:px-6 ${
        isScrolled
          ? "border-gray-200/20 bg-white/80 pt-0"
          : "border-transparent bg-white/60 lg:pt-4"
      }`}
    >
      <div className="container">
        <div className="flex h-16 items-center justify-between">
          <div className="flex grow items-center">
            <Link href="/" className="flex items-center space-x-2">
              <Image
                src="/logo.svg"
                alt="Spend-Fi logo"
                width={160}
                height={40}
                className={`transition-transform duration-300 ease-in-out ${
                  isScrolled ? "scale-80" : "scale-100"
                } h-8 w-32 md:h-10 md:w-40 lg:h-12 lg:w-46 xl:h-15 xl:w-50`}
                priority
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav
            className="hidden grow-2 items-center justify-between md:flex md:gap-8 lg:gap-10 xl:gap-12"
            aria-label="Main navigation"
          >
            <div className="flex grow-2 items-center justify-between gap-4">
              {NAV_LINKS.map(({href, label}) => (
                <Link
                  key={href}
                  href={href}
                  onClick={(e) => handleNavClick(e, href)}
                  className="nav-link grow text-center"
                >
                  {label}
                </Link>
              ))}
            </div>
            <div className="flex grow items-center justify-between">
              <Button variant="download">Download App</Button>
              <Button variant="ghost">Login</Button>
              <Button variant="ghost" className="border">
                Sign Up
              </Button>
            </div>
          </nav>

          {/* Mobile menu button */}
          <div className="flex grow justify-end md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleMobileMenu}
              className="p-2"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
            >
              <svg
                className="h-6 w-6 transition-transform duration-300"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                aria-hidden="true"
              >
                {isMobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                  />
                )}
              </svg>
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <nav
          className={`overflow-hidden transition-all duration-500 ease-in-out lg:hidden ${
            isMobileMenuOpen ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
          }`}
          aria-label="Mobile navigation"
        >
          <div className="border-t border-gray-200 py-4">
            <div className="flex flex-col space-y-4">
              {NAV_LINKS.map(({href, label}, index) => (
                <Link
                  key={href}
                  href={href}
                  className="transform px-2 py-2 text-xl font-medium text-text-primary duration-500 ease hover:opacity-80"
                  style={{
                    transitionDelay: isMobileMenuOpen
                      ? `${index * 50}ms`
                      : "0ms",
                  }}
                  onClick={(e) => handleNavClick(e, href)}
                >
                  {label}
                </Link>
              ))}
              <div className="mx-2 flex flex-col space-y-3 border-t border-gray-200 pt-4">
                <Link
                  href="/download"
                  className="mx-2 w-full rounded-full bg-light-blue p-4 text-center text-xl font-medium leading-3 text-text-primary transition-colors hover:bg-opacity-90"
                  onClick={closeMobileMenu}
                >
                  Download App
                </Link>
                <Button
                  variant="ghost"
                  className="border-none border-transparent text-lg font-semibold hover:border-text-primary"
                >
                  Login
                </Button>
                <Button
                  variant="ghost"
                  className="rounded-none border text-lg font-semibold"
                >
                  Sign Up
                </Button>
              </div>
            </div>
          </div>
        </nav>
      </div>
    </header>
  )
})
