/**
 * Scroll Reveal Plugin - Client Only
 * Uses IntersectionObserver to trigger CSS animations when elements enter the viewport.
 * Elements with class `animate-reveal-up`, `animate-reveal-left`, `animate-reveal-right`,
 * or `animate-reveal-down` start as invisible and animate in when they become visible.
 */
export default defineNuxtPlugin(() => {
    const REVEAL_CLASSES = [
        'animate-reveal-up',
        'animate-reveal-left',
        'animate-reveal-right',
        'animate-reveal-down',
        'animate-fade-in',
    ]

    const SELECTOR = REVEAL_CLASSES.map(c => `.${c}`).join(', ')

    const observe = () => {
        const elements = document.querySelectorAll<HTMLElement>(SELECTOR)

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible')
                        // Once visible, stop observing to avoid re-triggering
                        observer.unobserve(entry.target)
                    }
                })
            },
            {
                threshold: 0.08,
                rootMargin: '0px 0px -40px 0px',
            }
        )

        elements.forEach(el => observer.observe(el))

        return observer
    }

    // Re-observe after route changes (SPA navigation adds new elements)
    const router = useRouter()
    let observer: IntersectionObserver | null = null

    const refresh = () => {
        if (observer) observer.disconnect()
        // Small delay to allow DOM to render after route change
        setTimeout(() => {
            observer = observe()
        }, 100)
    }

    if (process.client) {
        // Initial page load
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', refresh)
        } else {
            refresh()
        }

        // Re-trigger on route navigation
        router.afterEach(() => {
            refresh()
        })
    }
})
