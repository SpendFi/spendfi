"use client"
import {useRef, useEffect, useState} from "react"
import {Button} from "./ui/button"
import Image from "next/image"
import gsap from "gsap"
import {ScrollTrigger} from "gsap/ScrollTrigger"
import {getAnimationDuration} from "@/hooks/useGSAPAnimation"

gsap.registerPlugin(ScrollTrigger)

interface Testimonial {
  name: string
  position: string
  field: string
  testimonial: string
  imgSrc: string
}

const TESTIMONIALS: readonly Testimonial[] = [
  {
    name: "Sarah Savitri",
    position: "CEO of Atlantic",
    field: "Trader",
    testimonial:
      "Absolutely cool and functional debit. Convenient currency exchange.",
    imgSrc: "/testimonial/sarah.svg",
  },
  {
    name: "David Ackerman",
    position: "CEO of Atomic",
    field: "Financial expert",
    testimonial:
      "My highest praise to the Spend-Fi team. This is a very cool thing.",
    imgSrc: "/testimonial/david.svg",
  },
  {
    name: "Lukas Under",
    position: "CTO of Global",
    field: "Engineer",
    testimonial:
      "Pleasantly surprised. I will recommend Spend-Fi to my friends.",
    imgSrc: "/testimonial/lucas.svg",
  },
] as const

const SCROLL_AMOUNT = 300

export default function Testimonials() {
  const scrollRef = useRef<HTMLDivElement | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const carouselRef = useRef<HTMLDivElement>(null)
  const navRef = useRef<HTMLDivElement>(null)

  // Use state to avoid hydration mismatch - defaults to 10 for both server and client
  const [testimonialCount, setTestimonialCount] = useState(10)

  // Update count only on client side after mount
  useEffect(() => {
    const updateCount = () => {
      setTestimonialCount(window.innerWidth < 768 ? 6 : 10)
    }

    updateCount()
    window.addEventListener("resize", updateCount)
    return () => window.removeEventListener("resize", updateCount)
  }, [])

  useEffect(() => {
    if (
      !containerRef.current ||
      !titleRef.current ||
      !carouselRef.current ||
      !navRef.current
    )
      return

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches

    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      // Animate title
      gsap.fromTo(
        titleRef.current,
        {
          y: 50,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: getAnimationDuration(1, 0.7),
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
            toggleActions: "play none none none",
          },
        }
      )

      // Animate testimonial carousel container
      gsap.fromTo(
        carouselRef.current,
        {
          x: 80,
          opacity: 0,
        },
        {
          x: 0,
          opacity: 1,
          duration: getAnimationDuration(0.8, 0.6),
          ease: "power3.out",
          scrollTrigger: {
            trigger: carouselRef.current,
            start: "top 75%",
            toggleActions: "play none none none",
          },
        }
      )

      // Animate navigation buttons
      gsap.fromTo(
        navRef.current,
        {
          y: 20,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: getAnimationDuration(0.6, 0.4),
          ease: "back.out(1.4)",
          scrollTrigger: {
            trigger: navRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      )
    })

    // Cleanup
    return () => ctx.revert()
  }, [])

  const handleScroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === "left" ? -SCROLL_AMOUNT : SCROLL_AMOUNT,
        behavior: "smooth",
      })
    }
  }
  return (
    <section
      ref={containerRef}
      className="container flex flex-col px-5 py-10 md:py-20 lg:px-6 xl:px-0"
    >
      <h2 ref={titleRef} className="text-center">
        What Users of
        <span className="highlighted-text ml-2"> Spend-Fi</span> Say
      </h2>
      <Button
        variant="download"
        className="mx-auto mt-4 px-4 font-semibold md:mt-6 lg:mt-8"
      >
        See all testimonials
      </Button>
      <div
        ref={(el) => {
          scrollRef.current = el
          carouselRef.current = el
        }}
        className="hide-scrollbar flex snap-x snap-mandatory items-stretch justify-start space-x-4 overflow-x-auto pt-10 sm:pt-12 lg:pt-22"
        style={{willChange: "scroll-position"}}
      >
        {Array(testimonialCount)
          .fill(TESTIMONIALS)
          .flat()
          .map((testimonial, idx) => (
            <article
              key={`${testimonial.name}-${idx}`}
              className="flex bg-white min-w-[300px] snap-start flex-col items-start justify-between rounded-xs border border-gray-800 p-6 lg:min-w-[32.2%]"
            >
              <Image
                width={96}
                height={96}
                src={testimonial.imgSrc}
                alt={`${testimonial.name} profile picture`}
                className="h-24 w-24 rounded-xs"
              />
              <Image
                width={36}
                height={36}
                src="/icons/quoteMark.svg"
                alt=""
                aria-hidden="true"
                className="my-4 h-6 w-6 sm:my-6 md:my-8 md:h-9 md:w-9 lg:my-10"
              />
              <p className="mt-2 text-lg font-normal md:leading-8 lg:mt-4 lg:leading-10 md:text-2xl lg:text-3xl">
                {testimonial.testimonial}
              </p>
              <div className="mt-10 flex flex-col items-start border-l-4 border-light-blue pl-2 lg:mt-14">
                <h3 className="text-sm font-semibold text-text-primary">
                  {testimonial.name}
                </h3>
                <p className="text-xs text-gray-500">{testimonial.field}</p>
                <p className="text-xs text-gray-500">{testimonial.position}</p>
              </div>
            </article>
          ))}
      </div>
      <div ref={navRef} className="mt-7 flex justify-center gap-2">
        <button
          onClick={() => handleScroll("left")}
          className="hidden h-12 w-12 p-0 bg-light-blue rounded-full md:flex justify-center text-center"
          aria-label="Scroll testimonials left"
        >
          <Image
            width={20}
            height={24}
            src="/icons/left.svg"
            alt="left arrow"
            aria-hidden="true"
            className="h-auto w-3"
          />
        </button>
        <button
          onClick={() => handleScroll("right")}
          className="hidden h-12 w-12 p-0 bg-light-blue rounded-full md:flex justify-center text-center"
          aria-label="Scroll testimonials right"
        >
          <Image
            width={20}
            height={24}
            src="/icons/right.svg"
            alt="right arrow"
            aria-hidden="true"
            className="h-auto w-3"
          />
        </button>
      </div>
    </section>
  )
}
