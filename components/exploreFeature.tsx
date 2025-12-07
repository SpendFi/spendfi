"use client"
import Image from "next/image"
import React, {useRef, useEffect} from "react"
import gsap from "gsap"
import {ScrollTrigger} from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)
const features = [
  {
    title: "Crypto Card",
    description:
      "Create a secure virtual USD Visa card funded by your USDT or BTC for everyday online payments.",
    imgSrc: "/features/cryptoCard.svg",
  },
  {
    title: "Swaps",
    description:
      "Swap USDT, BTC, and Fiat in seconds with seamless local integration",
    imgSrc: "/features/exchange.svg",
  },
  {
    title: "Send Money with $Tag",
    description:
      "Send and receive money instantly using your unique $Tag",
    imgSrc: "/features/referal.svg",
  },
  {
    title: "Earn",
    description: "Invite friends and earn 10% of their transaction fees as long as they use SpendFi.",
    imgSrc: "/features/vouchers.svg",
  },
  {
    title: "Phone Credits",
    description: "Top up your mobile instantly using your crypto balance.",
    imgSrc: "/features/credits.svg",
  },
  {
    title: "Buy Gift Cards",
    description:
      "Buy popular gift cards like PlayStation, Apple, and Google using your crypto balance.",
    imgSrc: "/features/gift.svg",
  },
]

export default function ExploreFeature() {
  const containerRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current || !titleRef.current || !gridRef.current) return

    // Animate title
    gsap.fromTo(
      titleRef.current,
      {
        y: -50,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      }
    )

    // Animate feature cards with stagger
    const featureCards = gridRef.current.children
    gsap.fromTo(
      featureCards,
      {
        y: 50,
        opacity: 0,
        scale: 0.95,
      },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.8,
        stagger: 0.12,
        ease: "back.out(1.4)",
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      }
    )
  }, [])

  return (
    <div
      ref={containerRef}
      className="container flex flex-col  px-5 lg:px-6 xl:px-0 py-10 md:py-18"
      id="features"
    >
      <h2 ref={titleRef} className="text-center">
        <span className="highlighted-text">SpendFi:</span> Features

      </h2>
      <div
        ref={gridRef}
        className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-10 xl:gap-14 pt-10 sm:pt-12 lg:pt-22"
      >
        {features.map((feature) => (
          <div
            key={feature.title}
            className="flex flex-col items-start gap-3 sm:gap-4 px-4"
          >
            {feature.imgSrc && (
              <Image
                width={220}
                height={200}
                src={feature.imgSrc}
                alt={feature.title}
                className="h-28 sm:h-32 lg:h-40 w-auto object-contain"
              />
            )}
            <div>
              <h3>{feature.title}</h3>
              <p className="text-base sm:text-lg xl:text-xl font-light leading-tight md:leading-8 tracking-tighter">
                {feature.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
