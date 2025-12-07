"use client"
import Image from "next/image"
import {Button} from "./ui/button"
import {useRef, useEffect} from "react"
import gsap from "gsap"
import {ScrollTrigger} from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

interface PaymentProvider {
  name: string
  icon: string
}

const PAYMENT_PROVIDERS: readonly PaymentProvider[] = [
  {
    name: "Apple Pay",
    icon: "/icons/apple.svg",
  },
  {
    name: "Google Pay",
    icon: "/icons/google.svg",
  },
] as const

export default function SeamlessCrypto() {
  const containerRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const card1Ref = useRef<HTMLImageElement>(null)
  const card2Ref = useRef<HTMLImageElement>(null)

  useEffect(() => {
    if (!containerRef.current || !contentRef.current || !cardRef.current) return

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
        card1Ref.current,
        {
          y: 50,
          opacity: 0,
          scale: 0.9,
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
        },
        0.2
      )
      .fromTo(
        card2Ref.current,
        {
          y: 50,
          opacity: 0,
          scale: 0.9,
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
        },
        0.4
      )

    // Animate buttons with stagger
    const buttons = contentRef.current.querySelectorAll("button")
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
    <section
      ref={containerRef}
      className="container relative flex flex-col items-center gap-10 px-5 py-18 sm:flex-row sm:gap-6 md:pt-22 lg:gap-8 lg:px-6 xl:px-0"
    >
      <div
        ref={cardRef}
        className="relative mx-auto h-auto w-full px-10 sm:w-2/5"
      >
        <Image
          ref={card2Ref}
          src="/assets/cards/s-card-2.png"
          alt="Spend-Fi crypto debit card with payment capabilities"
          height={574}
          width={494}
          className="h-auto w-full object-contain"
        />
        <Image
          ref={card1Ref}
          src="/assets/cards/s-card-1.png"
          alt="Spend-Fi crypto debit card with payment capabilities"
          height={574}
          width={494}
          className="absolute -left-8 -top-4 z-10 h-auto w-full max-h-[95%] object-contain md:-left-18 md:-top-6"
        />
      </div>
      <div ref={contentRef} className="sm:w-3/5">
        <h2 className="leading-sm tracking-tighter text-text-primary">
          <span className="highlighted-text mr-1 inline-block">SpendFi:</span>
          <span> One App for Your Crypto & Everyday Spending</span>
        </h2>
        <p className="my-4 text-base font-light leading-tight tracking-tighter sm:text-lg md:text-xl md:leading-relaxed lg:my-6 xl:mb-8 xl:text-2xl">
          <b></b>Use your Spendfi card anywhere Visa or Mastercard is accepted,
          <br className="hidden lg:block" />Move funds instantly between USDT, BTC, and Fiat in one simple dashboard
        </p>
        <div className="flex flex-col gap-5">
          <h3 className="decoration-5 decoration-light-blue underline underline-offset-1">
            Our cards are compatible with
          </h3>
          <div className="flex items-center gap-5">
            {PAYMENT_PROVIDERS.map((provider) => (
              <Button
                key={provider.name}
                variant="default"
                size="default"
                className="inline-flex items-center gap-1 px-8 py-3 sm:px-12 xl:py-4"
              >
                <Image
                  src={provider.icon}
                  alt={provider.name}
                  width={18}
                  height={34}
                />
                <span className="mt-1 text-xl leading-none md:text-2xl">
                  Pay
                </span>
              </Button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
