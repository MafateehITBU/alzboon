'use client'

import { useLayoutEffect, useRef } from 'react'

export default function PracticeSectionTitle({ children }) {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const node = ref.current
    if (!node) return undefined

    function fit() {
      node.style.fontSize = ''
      const maxSize = Number.parseFloat(window.getComputedStyle(node).fontSize) || 44
      let size = maxSize
      node.style.fontSize = `${size}px`
      const available = node.parentElement?.clientWidth || node.clientWidth
      while (node.scrollWidth > available && size > 12) {
        size -= 0.5
        node.style.fontSize = `${size}px`
      }
    }

    fit()
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(fit)
    if (node.parentElement) observer?.observe(node.parentElement)
    window.addEventListener('resize', fit)
    return () => {
      observer?.disconnect()
      window.removeEventListener('resize', fit)
    }
  }, [children])

  return (
    <h2
      ref={ref}
      id="practice-title"
      className="mx-auto mt-[18px] w-full text-center font-abu text-[44px] leading-[1.15] font-normal tracking-[-0.5px] whitespace-nowrap text-ink max-[1439px]:text-[38px] max-[1023px]:text-[34px] max-[767px]:text-[28px] max-[767px]:tracking-normal"
    >
      {children}
    </h2>
  )
}
