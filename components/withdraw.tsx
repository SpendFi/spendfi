"use client"
import Calculator from "@/components/calculator"
import {Button} from "./ui/button"
import {useRef, useEffect} from "react"
import gsap from "gsap"
import {ScrollTrigger} from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export default function Withdraw() {
  const containerRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const formRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current || !contentRef.current || !formRef.current) return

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
        formRef.current,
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
  }, [])

  return (
    <section
      ref={containerRef}
      className="container flex flex-col-reverse justify-between px-5 py-18 sm:flex-row md:pt-22 lg:px-6 xl:px-0"
    >
      <div ref={contentRef} className="pr-2 sm:w-3/5">
        <h2 className="leading-none">
          We do Crypto Swaps
          <span className="highlighted-text ml-1 block">
            Instantly, Anytime.
          </span>
        </h2>
        <p className="my-4 text-base font-light leading-tight tracking-tighter sm:text-lg md:text-xl md:leading-relaxed lg:my-6 xl:mb-8 xl:text-2xl">
          Easily swap USDT for Bitcoin or Fiat, Buy Giftcards <br />
          Unlock perks of Buying airtime, data, earn commisions all while<br />
          keeping track of your transactions.
        </p>

        <Button
          variant="default"
          size="default"
          className="px-10 py-3 text-xl md:px-14 md:py-4 md:text-2xl lg:px-17 lg:py-5 lg:text-3xl"
        >
          Start Now
        </Button>
      </div>
      <div ref={formRef} className="relative mb-10 sm:mb-0 sm:w-2/5">
        <Calculator />
      </div>
    </section>
  )
}
