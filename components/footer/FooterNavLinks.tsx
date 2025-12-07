import Link from "next/link"
import {Button} from "../ui/button"

interface FooterNavLink {
  href: string
  label: string
  type?: "link" | "button"
}

const NAV_LINKS: readonly FooterNavLink[] = [
  {href: "#faq", label: "FAQ"},
  {href: "/terms", label: "Terms of Service"},
  {href: "/privacy", label: "Privacy Policy"},
  {href: "/download", label: "Download App", type: "button"},
] as const

const linkBaseClasses =
  "grow border-charcoal py-4 font-semibold leading-none transition-colors hover:bg-light-blue/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hero-gradient-end"

export function FooterNavLinks() {
  const currentYear = new Date().getFullYear()

  return (
    <nav
      className="mt-4 flex w-full grow flex-col border-charcoal sm:mt-0 sm:flex-row sm:border sm:border-x-0 md:border-y lg:w-auto"
      aria-label="Footer navigation"
    >
      {NAV_LINKS.map((link) =>
        link.type === "button" ? (
          <div
            key={link.href}
            className="flex grow items-center text-center sm:justify-around sm:border-r sm:border-charcoal sm:px-2 lg:px-4 xl:px-6"
          >
            <Button type="button" variant="download" className="px-4 sm:px-2">
              {link.label}
            </Button>
          </div>
        ) : (
          <Link
            key={link.href}
            href={link.href}
            className={`${linkBaseClasses} inline-flex text-charcoal sm:justify-center sm:border-r sm:text-sm md:text-base lg:px-4 lg:text-lg xl:px-6 xl:text-xl`}
          >
            {link.label}
          </Link>
        )
      )}
      <span className="grow py-4 font-semibold leading-none text-charcoal sm:px-2 sm:text-center sm:text-sm md:text-base lg:px-4 lg:text-lg xl:px-6 xl:text-xl">
        © Spend-Fi {currentYear}
      </span>
    </nav>
  )
}
