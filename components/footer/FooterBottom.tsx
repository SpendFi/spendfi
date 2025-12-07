import Image from "next/image"
import {FooterNavLinks} from "./FooterNavLinks"

export function FooterBottom() {
  return (
    <div className="mt-10 flex flex-col items-center gap-10 sm:gap-10 lg:flex-row lg:justify-between lg:mt-15 xl:gap-22">
      <Image
        src="/logo.svg"
        alt="Spend-Fi Logo"
        width={121}
        height={35}
        className="hidden h-9 w-30 sm:block sm:w-50 lg:w-30"
      />
      <FooterNavLinks />
    </div>
  )
}
