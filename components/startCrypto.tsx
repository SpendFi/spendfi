"use client"
import Image from "next/image"
import {Button} from "./ui/button"
import {useRef, useEffect} from "react"
import gsap from "gsap"
import {ScrollTrigger} from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

interface AppStoreButton {
  name: string
  icon: string
  label: string
  sub: string
}

const APP_STORE_BUTTONS: readonly AppStoreButton[] = [
  {
    name: "Apple Pay",
    icon: "/icons/apple.svg",
    label: "App Store",
    sub: "Download on the",
  },
  {
    name: "Google Pay",
    icon: "/icons/google.svg",
    label: "Google Play",
    sub: "Get it on",
  },
] as const

export default function StartCrypto() {
  const containerRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)
  const buttonsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (
      !containerRef.current ||
      !contentRef.current ||
      !cardsRef.current ||
      !buttonsRef.current
    )
      return

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 75%",
        toggleActions: "play none none none",
      },
      defaults: {
        duration: 1,
        ease: "power3.out",
      },
    })

    // Unified animation sequence
    timeline
      .fromTo(
        contentRef.current,
        {
          x: -80,
          opacity: 0,
        },
        {
          x: 0,
          opacity: 1,
        },
        0
      )
      .fromTo(
        cardsRef.current,
        {
          x: 80,
          opacity: 0,
          scale: 0.95,
        },
        {
          x: 0,
          opacity: 1,
          scale: 1,
        },
        0.2
      )

    // Animate buttons with stagger
    const buttons = buttonsRef.current.children
    gsap.fromTo(
      buttons,
      {
        y: 20,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.15,
        ease: "back.out(1.4)",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
          toggleActions: "play none none none",
        },
      }
    )
  }, [])

  return (
    <div
      ref={containerRef}
      className="container px-5 py-18 md:pt-22 lg:px-6 xl:px-0"
    >
      <div className="mx-auto flex max-w-96 flex-col items-center justify-center gap-2 border bg-backshadow sm:max-w-full sm:flex-row sm:gap-2 md:gap-8 lg:justify-between lg:gap-12 lg:pl-16">
        <div
          ref={contentRef}
          className="space-y-2 px-6 py-10 sm:w-3/5 sm:py-4 md:w-1/2 lg:space-y-8"
        >
          <h2 className="mb-10 leading-none sm:mb-0">
            Unlock Online<br className="hidden md:block" /> Spending
            <br className="hidden md:block" />
            <span className="highlighted-text"> with Spend-Fi:</span>
          </h2>

          <div
            ref={buttonsRef}
            className="flex flex-col items-center gap-2 sm:flex-row sm:gap-3 md:gap-4 xl:gap-5"
          >
            {APP_STORE_BUTTONS.map((button) => (
              <Button
                key={button.name}
                variant="default"
                size="default"
                className="inline-flex w-full items-center justify-center gap-2 p-2 sm:w-auto sm:justify-start md:py-4 xl:px-6"
              >
                <Image
                  src={button.icon}
                  alt={button.name}
                  width={25}
                  height={30}
                />
                <div className="flex flex-col items-start justify-start">
                  <span className="text-sm font-light leading-none">
                    {button.sub}
                  </span>
                  <span className="text-base font-semibold leading-none xl:text-lg">
                    {button.label}
                  </span>
                </div>
              </Button>
            ))}
          </div>
        </div>
        <div
          ref={cardsRef}
          className="relative flex items-end sm:w-2/5 sm:self-stretch md:w-1/2"
        >
          <Image
            src="/cards.svg"
            alt="Crypto debit cards showing various currencies"
            height={574}
            width={494}
            className="h-auto w-full pt-6 sm:pt-0"
          />
        </div>
      </div>
    </div>
  )
}
