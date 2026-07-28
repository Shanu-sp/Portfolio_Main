import { useEffect, useState } from 'react'

export const useActiveSection = (sectionIds: string[], offsetPercent = 30) => {
  const [activeSection, setActiveSection] = useState<string>('')

  useEffect(() => {
    const callback = (entries: IntersectionObserverEntry[]) => {
      // Find the entry that is currently intersecting the viewport
      const visibleEntries = entries.filter((entry) => entry.isIntersecting)
      
      if (visibleEntries.length > 0) {
        // If multiple sections are intersecting, we can select the one closest to the top of the viewport
        const primaryEntry = visibleEntries.reduce((prev, curr) => {
          return curr.boundingClientRect.top < prev.boundingClientRect.top ? curr : prev
        })
        setActiveSection(primaryEntry.target.id)
      }
    }

    const observerOptions: IntersectionObserverInit = {
      root: null, // viewport
      rootMargin: `-${offsetPercent}% 0px -${100 - offsetPercent - 20}% 0px`, // custom bounding box in vertical center
      threshold: 0,
    }

    const observer = new IntersectionObserver(callback, observerOptions)

    sectionIds.forEach((id) => {
      const element = document.getElementById(id)
      if (element) {
        observer.observe(element)
      }
    })

    return () => {
      observer.disconnect()
    }
  }, [sectionIds, offsetPercent])

  return activeSection
}
