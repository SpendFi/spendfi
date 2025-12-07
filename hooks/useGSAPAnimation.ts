import { useEffect, useRef, RefObject } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

interface UseGSAPAnimationOptions {
    trigger?: RefObject<HTMLElement>
    start?: string
    toggleActions?: string
    onEnter?: () => void
    onLeave?: () => void
    markers?: boolean
    once?: boolean
    disabled?: boolean
}

/**
 * Custom hook for GSAP animations with proper cleanup and performance optimizations
 * @param animationFn - Function that creates the GSAP animation
 * @param options - ScrollTrigger options
 * @param deps - Dependency array for useEffect
 */
export function useGSAPAnimation(
    animationFn: (ctx: gsap.Context) => void | (() => void),
    options: UseGSAPAnimationOptions = {},
    deps: React.DependencyList = []
) {
    const animationRef = useRef<gsap.Context | null>(null)

    useEffect(() => {
        // Check for reduced motion preference
        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches

        if (prefersReducedMotion || options.disabled) {
            return
        }

        // Create GSAP context for better cleanup
        const ctx = gsap.context(() => {
            animationFn(ctx)
        })

        animationRef.current = ctx

        // Cleanup function
        return () => {
            ctx.revert()
            animationRef.current = null
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, deps)

    return animationRef
}

/**
 * Utility to create mobile-optimized GSAP animations
 */
export const isMobile = () =>
    typeof window !== "undefined" && window.innerWidth < 768

/**
 * Get animation duration based on device
 */
export const getAnimationDuration = (desktop: number, mobile?: number) => {
    if (typeof window === "undefined") return desktop
    return isMobile() ? mobile ?? desktop * 0.7 : desktop
}

/**
 * Get stagger value based on device
 */
export const getStaggerValue = (desktop: number, mobile?: number) => {
    if (typeof window === "undefined") return desktop
    return isMobile() ? mobile ?? desktop * 0.5 : desktop
}
