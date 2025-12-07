import { useCallback } from "react"
import { gsap } from "gsap"

export const useSmoothScroll = () => {
    const scrollToSection = useCallback((e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        // Check if it's an anchor link
        if (!href.startsWith("#")) return

        e.preventDefault()

        const targetId = href.substring(1)
        const targetElement = document.getElementById(targetId)

        if (targetElement) {
            const yOffset = -80 // Offset for spacing from top
            const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset + yOffset

            // Create a temporary object to animate
            const scrollObj = { value: window.pageYOffset }

            // Smooth scroll animation with GSAP
            gsap.to(scrollObj, {
                value: targetPosition,
                duration: 1.2,
                ease: "power3.inOut",
                onUpdate: () => {
                    window.scrollTo(0, scrollObj.value)
                },
            })
        }
    }, [])

    return { scrollToSection }
}
