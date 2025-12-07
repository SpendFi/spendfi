"use client"

import Image from "next/image"
import {Button} from "../ui/button"

export function NewsletterSection() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // Handle newsletter subscription
  }

  return (
    <div className="mb-10 flex flex-col justify-center gap-5 sm:w-2/5 sm:flex-col-reverse md:flex-row lg:mb-0 lg:gap-9">
      <Image
        src="/logo-footer.svg"
        alt="Spend-Fi Logo"
        width={174}
        height={205}
        className="mx-auto h-auto sm:hidden sm:w-2/5 md:mx-0 lg:mt-[69px] lg:block"
      />
      <div className="mx-auto flex max-w-96 flex-col gap-4 lg:w-3/5">
        <h4 className="text-lg tracking-tighter md:text-xl xl:text-2xl">
          Stay informed with the latest news about crypto through our newsletter
        </h4>
        <form
          className="flex flex-col"
          onSubmit={handleSubmit}
          aria-label="Newsletter subscription"
        >
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            required
            className="mb-1 rounded-sm border border-gray-300 p-3 text-lg focus:border-transparent focus:outline-none focus:ring-2 focus:ring-hero-gradient-end lg:text-xl"
            placeholder="Enter your email"
            aria-required="true"
          />
          <Button
            type="submit"
            variant="default"
            className="px-3 py-4 text-left text-base font-semibold lg:text-xl"
          >
            Subscribe
          </Button>
        </form>
      </div>
    </div>
  )
}
