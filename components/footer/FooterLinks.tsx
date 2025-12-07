import Link from "next/link"

interface LinkItem {
  href: string
  label: string
}

interface FooterLinksSectionProps {
  title: string
  links: readonly LinkItem[]
}

export function FooterLinksSection({title, links}: FooterLinksSectionProps) {
  return (
    <nav aria-label={title}>
      <h4 className="mb-8 text-lg leading-7 tracking-tighter lg:text-xl">
        {title}
      </h4>
      <ul className="space-y-[10.95px]">
        {links.map((link) => {
          const isExternal = link.href.startsWith("http")
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                className="footer-link rounded-sm hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hero-gradient-end"
                {...(isExternal && {
                  target: "_blank",
                  rel: "noopener noreferrer",
                })}
              >
                {link.label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
