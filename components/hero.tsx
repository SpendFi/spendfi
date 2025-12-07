"use client"
import Image from "next/image"
import {Button} from "./ui/button"
import {useRef, useEffect} from "react"
import gsap from "gsap"

export const Hero = () => {
  const h1Ref = useRef<HTMLHeadingElement>(null)
  const cardRef = useRef<HTMLImageElement>(null)
  const descriptionRef = useRef<HTMLParagraphElement>(null)
  const getTheAppRef = useRef<HTMLButtonElement>(null)
  const transferRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const timeline = gsap.timeline({
      defaults: {
        duration: 1,
        ease: "power3.out",
      },
    })

    // Unified hero animation sequence with stagger
    timeline
      .fromTo(
        h1Ref.current,
        {
          y: -80,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
        },
        0
      )
      .fromTo(
        descriptionRef.current,
        {
          y: 30,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
        },
        0.2
      )
      .fromTo(
        getTheAppRef.current,
        {
          y: 30,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
        },
        0.4
      )
      .fromTo(
        transferRef.current,
        {
          y: 30,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
        },
        0.6
      )
      .fromTo(
        cardRef.current,
        {
          x: 100,
          opacity: 0,
          scale: 0.95,
        },
        {
          x: 0,
          opacity: 1,
          scale: 1,
        },
        0.3
      )
  }, [])

  return (
    <section className="container relative flex flex-col px-5 sm:flex-row lg:px-6 xl:px-0">
      {/* Left Content */}
      <div className="mt-0 sm:mt-4">
        <div>
          <h1 ref={h1Ref} className="tracking-tighter leading-none">
            <span className="highlighted-text block">Your Virtual</span>
            <span className="text-black">
              Dollar Card <br />Powered by  <br /> Crypto.
            </span>
          </h1>
          <p
            ref={descriptionRef}
            className="my-4 text-base font-light leading-tight tracking-tighter sm:max-w-1/2 sm:text-lg md:my-6 md:max-w-3/5 md:text-xl md:leading-relaxed lg:my-10 xl:text-2xl"
          >
            <b>Spendfi gives you USD virtual cards and Crypto wallet.</b><br /> <b>Fund with USDT, Bitcoin  or Fiat, shop and withdraw Cash globally</b>
          </p>
        </div>
        <div>
          <Button
            ref={getTheAppRef}
            variant="default"
            className="text-xl leading-normal hover:bg-opacity-90 md:px-14 md:py-4 md:text-2xl lg:px-17 lg:py-5 lg:text-3xl"
          >
            Get the App
          </Button>
        </div>
        <div
          ref={transferRef}
          className="my-8 pr-2 sm:mt-12 sm:max-w-3/5 lg:mt-24 lg:max-w-3/5"
        >
          <h2 className="font-light leading-sm tracking-tighter text-text-primary">
            Withdraw, send, and shop with your crypto — all in one app
            <br className="hidden md:block" /> no hidden fees.
          </h2>
        </div>
      </div>

      {/* Right Content - Card Images */}
      <div className="hidden sm:block">
        <Image
          ref={cardRef}
          src="/hero-right.svg"
          alt="Crypto debit cards and exchange interface"
          height={1100}
          width={100}
          className="absolute right-0 md:-top-6 h-auto w-full sm:w-1/2"
          priority
        />
      </div>
    </section>
  )
}
