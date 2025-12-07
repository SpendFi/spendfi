"use client"

import {useState, useCallback, memo, useRef, useEffect} from "react"
import Image from "next/image"
import gsap from "gsap"
import {ScrollTrigger} from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

interface AccordionItem {
  id: number
  question: string
  answer: string
}

const accordionItems: readonly AccordionItem[] = [
  {
    id: 1,
    question: "How do I create an account on Spend-Fi?",
    answer:
      "Download the Spendfi app, sign up with your email or phone number, and complete a quick identity check to unlock all features",
  },
  {
    id: 2,
    question: "Which cryptocurrencies can I use on Spend-Fi?",
    answer:
      "You can start with USDT and BTC or Fiat. We’ll add more supported assets over time",
  },
  {
    id: 3,
    question: "How do I fund my card?",
    answer:
      "Transfer USDT or BTC into your Spendfi wallet, then move funds onto your virtual card with a few taps.",
  },
  {
    id: 4,
    question: "Is Spendfi safe?",
    answer:
      "We use bank-grade encryption, secure custody partners, and two-factor authentication to keep your funds and data safe.",
  },
  {
    id: 5,
    question: "Can I use my Spendfi card internationally?",
    answer:
      "Yes. Your virtual USD card works on any website that accepts Visa or Mastercard worldwide.",
  },
] as const

const AccordionItem = memo(function AccordionItem({
  item,
  isOpen,
  onToggle,
}: {
  item: AccordionItem
  isOpen: boolean
  onToggle: () => void
}) {
  const answerContainerRef = useRef<HTMLDivElement>(null)
  const iconContainerRef = useRef<HTMLDivElement>(null)
  const contentWrapperRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (
      !answerContainerRef.current ||
      !iconContainerRef.current ||
      !contentWrapperRef.current
    )
      return

    if (isOpen) {
      // Get the full height of the content
      const content = contentWrapperRef.current
      content.style.height = "auto"
      const fullHeight = content.scrollHeight

      // Opening animation for content wrapper height
      gsap.fromTo(
        content,
        {
          height: 0,
        },
        {
          height: fullHeight,
          duration: 0.4,
          ease: "power2.out",
          onComplete: () => {
            content.style.height = "auto"
          },
        }
      )

      // Opening animation for answer
      gsap.to(answerContainerRef.current, {
        gridTemplateRows: "1fr",
        opacity: 1,
        marginTop: "0.5rem",
        duration: 0.4,
        ease: "power2.out",
      })

      // Icon rotation when opening
      gsap.to(iconContainerRef.current, {
        rotation: 180,
        scale: 1.1,
        duration: 0.3,
        ease: "power2.inOut",
      })
    } else {
      // Get the current height before collapsing
      const content = contentWrapperRef.current
      const currentHeight = content.scrollHeight

      // Closing animation for content wrapper height
      gsap.fromTo(
        content,
        {
          height: currentHeight,
        },
        {
          height: 0,
          duration: 0.3,
          ease: "power2.in",
        }
      )

      // Closing animation for answer
      gsap.to(answerContainerRef.current, {
        gridTemplateRows: "0fr",
        opacity: 0,
        marginTop: "0rem",
        duration: 0.3,
        ease: "power2.in",
      })

      // Icon rotation when closing
      gsap.to(iconContainerRef.current, {
        rotation: 0,
        scale: 1,
        duration: 0.3,
        ease: "power2.inOut",
      })
    }
  }, [isOpen])

  return (
    <div
      className="border-b-2 border-gray-200 cursor-pointer transition-colors hover:bg-gray-50/30 py-4"
      onClick={onToggle}
      role="button"
      aria-expanded={isOpen}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault()
          onToggle()
        }
      }}
    >
      <div
        className={`container flex justify-between gap-2 sm:gap-4 md:gap-40 ${
          isOpen ? "items-start" : "items-center"
        }`}
      >
        <span
          className={`text-2xl sm:text-3xl md:text-5xl lg:text-7xl md:min-w-30  leading-none font-bold transition-colors duration-300 ${
            isOpen ? "text-hero-button-bg" : "text-light-blue"
          }`}
        >
          {String(item.id).padStart(2, "0")}.
        </span>
        <div className="flex-1">
          <h4>{item.question}</h4>
          <div
            ref={contentWrapperRef}
            className="overflow-hidden"
            style={{
              height: isOpen ? "auto" : 0,
            }}
          >
            <div
              ref={answerContainerRef}
              className="grid overflow-hidden"
              style={{
                gridTemplateRows: isOpen ? "1fr" : "0fr",
                opacity: isOpen ? 1 : 0,
                marginTop: isOpen ? "0.5rem" : "0rem",
              }}
            >
              <div className="overflow-hidden">
                <p className="text-sm text-gray-600 leading-relaxed max-w-md">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        </div>
        <div
          ref={iconContainerRef}
          className={`w-8 h-8 px-2.5 pt-3 rounded-full shrink-0 ${
            isOpen ? "bg-hero-button-bg" : "bg-light-blue"
          }`}
          style={{
            transform: isOpen
              ? "rotate(180deg) scale(1.1)"
              : "rotate(0deg) scale(1)",
          }}
        >
          <Image
            width={14}
            height={16}
            src={isOpen ? "/assets/chevron-up.png" : "/assets/chevron-down.png"}
            alt={isOpen ? "Collapse" : "Expand"}
            className="transition-transform duration-300"
          />
        </div>
      </div>
    </div>
  )
})

function Faqs() {
  const [openId, setOpenId] = useState<number | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const itemsRef = useRef<HTMLDivElement>(null)

  const toggle = useCallback((id: number) => {
    setOpenId((current) => (current === id ? null : id))
  }, [])

  useEffect(() => {
    if (!containerRef.current || !titleRef.current || !itemsRef.current) return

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
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      }
    )

    // Animate FAQ items with stagger
    const items = itemsRef.current.children
    gsap.fromTo(
      items,
      {
        x: -50,
        opacity: 0,
      },
      {
        x: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: itemsRef.current,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      }
    )
  }, [])

  return (
    <div ref={containerRef} className="px-5 lg:px-6 xl:px-0 py-10 md:py-20">
      <h2
        ref={titleRef}
        className="container highlighted-text font-bold lg:font-semibold mb-5 tracking-tight lg:tracking-normal text-2xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[86px]"
      >
        Frequently Asked Questions
      </h2>
      <div ref={itemsRef}>
        {accordionItems.map((item) => (
          <AccordionItem
            key={item.id}
            item={item}
            isOpen={openId === item.id}
            onToggle={() => toggle(item.id)}
          />
        ))}
      </div>
    </div>
  )
}

export default Faqs
