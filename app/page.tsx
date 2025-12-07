import dynamic from "next/dynamic"
import {Header} from "@/components"
import {Hero} from "@/components/hero"
import Image from "next/image"

// Lazy load components below the fold for better performance
const Footer = dynamic(() =>
  import("@/components").then((mod) => ({default: mod.Footer}))
)
const ExploreFeature = dynamic(() => import("@/components/exploreFeature"))
const FAQs = dynamic(() => import("@/components/faqs"))
const SeamlessCrypto = dynamic(() => import("@/components/seamlessCrypto"))
const StartCrypto = dynamic(() => import("@/components/startCrypto"))
const Testimonials = dynamic(() => import("@/components/testimonials"))
const Withdraw = dynamic(() => import("@/components/withdraw"))

export default function Home() {
  return (
    <>
      <Header />
      <div className="min-h-screen mx-auto overflow-x-hidden" id="home">
        <div className="mt-6">
          <div className="hero-container relative overflow-hidden">
            <Image
              src="/hero-right-bg.svg"
              alt="Hero Background"
              priority
              height={1100}
              width={200}
              className="absolute -right-[45vw] bottom-0 -top-[23vw] h-auto w-full"
            />
            <Hero />
          </div>
          <div className="bg-light-gray relative overflow-hidden">
            <Image
              src="/left-bg.svg"
              alt="Hero Background"
              priority
              height={1100}
              width={200}
              className="absolute left-0 top-15 max-w-[1000px] sm:top-8 md:top-12 w-full sm:max-w-[500px] md:max-w-[800px] lg:max-w-7xl  h-auto"
            />
            <SeamlessCrypto />
            <div className="bg-white">
              <Withdraw />
            </div>
          </div>

          <div className="bg-light-gray relative overflow-hidden">
            <Image
              src="/testimonials-left.svg"
              alt="Hero Background"
              priority
              height={1100}
              width={200}
              className="absolute right-0 top-15 max-w-[1000px] sm:top-8 md:top-12 lg:top-[20%] w-full sm:max-w-[500px] md:max-w-[800px] lg:max-w-7xl  h-auto"
            />
            <ExploreFeature />
            <Testimonials />
          </div>
          <div id="about">
            <FAQs />
          </div>
          <div className="bg-light-gray">
            <StartCrypto />
          </div>
        </div>
        <Footer />
      </div>
    </>
  )
}
