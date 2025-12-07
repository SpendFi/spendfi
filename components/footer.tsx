import {cn} from "@/lib/utils"
import {FooterBottom} from "./footer/FooterBottom"
import {FooterLinksSection} from "./footer/FooterLinks"
import {NewsletterSection} from "./footer/NewsletterSection"

interface FooterProps {
  className?: string
}

const SOCIAL_LINKS = [
  {href: "https://linkedin.com", label: "Linkedin"},
  {href: "https://twitter.com", label: "Twitter"},
  {href: "https://instagram.com", label: "Instagram"},
  {href: "https://facebook.com", label: "Facebook"},
] as const

const FEATURE_LINKS = [
  {href: "#wallet", label: "Crypto Wallet"},
  {href: "#card", label: "Crypto Card"},
  {href: "#exchange", label: "Crypto Exchange"},
] as const

const SUPPORT_LINKS = [
  {href: "/contact", label: "Contact Us"},
  {href: "/chat", label: "Online Chat"},
] as const

export function Footer({className}: FooterProps) {
  return (
    <footer className={cn(className)} role="contentinfo">
      <div className="container px-5 py-18 pb-10 md:pt-22 lg:px-6 xl:px-0">
        <div className="flex flex-col gap-6 sm:flex-row">
          <NewsletterSection />

          <div className="mx-auto flex w-full grow flex-row justify-between sm:w-3/5 md:justify-center md:gap-10 lg:gap-16 xl:gap-20">
            <FooterLinksSection title="Social Media" links={SOCIAL_LINKS} />
            <FooterLinksSection title="Features" links={FEATURE_LINKS} />
            <FooterLinksSection title="Support" links={SUPPORT_LINKS} />
          </div>
        </div>

        <FooterBottom />
      </div>
    </footer>
  )
}
