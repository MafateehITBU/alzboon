'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Link from 'next/link'
import arrow from '@/assets/icons/icon-arrow-details.svg'
import { assetSrc } from '@/lib/utils/assetSrc'
import MobileAutoCarousel from '@/components/website/MobileAutoCarousel'

const DESKTOP_VISIBLE = 3
const INTERVAL_MS = 7000
const CARD_WIDTH = 379
const CARD_GAP = 23
const STEP = CARD_WIDTH + CARD_GAP
const VIEWPORT_WIDTH = DESKTOP_VISIBLE * CARD_WIDTH + (DESKTOP_VISIBLE - 1) * CARD_GAP

function PracticeCard({ area, detailsLabel, isArabic = false }) {
  const arrowClassName = `h-[11px] w-[11px] ${isArabic ? 'rotate-180' : ''}`

  return (
    <article className="flex h-full min-h-[320px] flex-col rounded-lg bg-card p-6 shadow-card">
      <div className="grid h-12 w-12 shrink-0 place-items-center rounded bg-[rgba(63,131,119,0.1)]">
        <img
          src={assetSrc(area.icon)}
          alt=""
          width={area.iconWidth}
          height={area.iconHeight}
          className="object-contain"
          style={{ width: area.iconWidth, height: area.iconHeight }}
        />
      </div>
      {area.eyebrow ? (
        <p className="mt-[18px] font-abu text-[13px] leading-4 tracking-[0.55px] text-[#3F8377] uppercase">
          {area.eyebrow}
        </p>
      ) : null}
      <h3
        className={`${area.eyebrow ? 'mt-2.5' : 'mt-[18px]'} font-abu text-[18px] leading-[24px] font-bold tracking-[0.8px] text-ink uppercase max-[767px]:text-[16px] max-[767px]:leading-[22px] max-[767px]:tracking-[0.4px]`}
      >
        {area.title}
      </h3>
      <p className="mt-3 flex-1 font-abu text-[15px] leading-[22px] text-body-strong max-[767px]:text-sm max-[767px]:leading-[1.45]">
        {area.body}
      </p>
      {area.href ? (
        <Link
          href={area.href}
          className="mt-auto inline-flex items-center gap-2 pt-[18px] font-abu text-[14px] leading-6 font-bold tracking-[1px] text-gold"
        >
          {detailsLabel}
          <img src={assetSrc(arrow)} alt="" width="11" height="11" className={arrowClassName} />
        </Link>
      ) : (
        <p className="mt-auto inline-flex items-center gap-2 pt-[18px] font-abu text-[14px] leading-6 font-bold tracking-[1px] text-gold">
          {detailsLabel}
          <img src={assetSrc(arrow)} alt="" width="11" height="11" className={arrowClassName} />
        </p>
      )}
    </article>
  )
}

function DesktopDots({ count, active, onSelect, label }) {
  if (count <= 1) return null

  return (
    <div className="mt-10 flex items-center justify-center gap-2" role="tablist" aria-label={label}>
      {Array.from({ length: count }, (_, index) => (
        <button
          key={index}
          type="button"
          role="tab"
          aria-selected={active === index}
          aria-label={`Go to slide ${index + 1}`}
          className={`h-2.5 rounded-full transition-[width,background-color] duration-300 ${
            active === index ? 'w-6 bg-teal' : 'w-2.5 bg-line'
          }`}
          onClick={() => onSelect(index)}
        />
      ))}
    </div>
  )
}

function DesktopPracticeCarousel({ areas, detailsLabel, isArabic }) {
  const count = areas.length
  const shouldRotate = count > 1
  const initialCenter = count >= 3 ? 1 : 0
  const [offset, setOffset] = useState(shouldRotate ? count + initialCenter : initialCenter)
  const [animate, setAnimate] = useState(true)
  const [paused, setPaused] = useState(false)
  const [cardHeight, setCardHeight] = useState(null)
  const measureRef = useRef(null)
  const normalizeTimerRef = useRef(null)

  const loop = shouldRotate ? [...areas, ...areas, ...areas] : areas
  const activeDot = ((offset % count) + count) % count

  useLayoutEffect(() => {
    const root = measureRef.current
    if (!root) return undefined

    function measure() {
      const cards = root.querySelectorAll('[data-practice-measure="true"]')
      let tallest = 0
      cards.forEach((node) => {
        tallest = Math.max(tallest, node.getBoundingClientRect().height)
      })
      if (tallest > 0) setCardHeight(Math.ceil(tallest))
    }

    measure()
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure)
    if (observer) observer.observe(root)
    window.addEventListener('resize', measure)
    return () => {
      observer?.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [areas, detailsLabel, isArabic])

  useEffect(() => {
    return () => {
      if (normalizeTimerRef.current) window.clearTimeout(normalizeTimerRef.current)
    }
  }, [])

  function normalizeAfterMove(nextOffset) {
    if (!shouldRotate) return
    if (normalizeTimerRef.current) window.clearTimeout(normalizeTimerRef.current)

    normalizeTimerRef.current = window.setTimeout(() => {
      let normalized = nextOffset
      if (normalized < count) normalized += count
      else if (normalized >= count * 2) normalized -= count
      else return

      setAnimate(false)
      setOffset(normalized)
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => setAnimate(true))
      })
    }, 720)
  }

  function moveBy(delta) {
    setAnimate(true)
    setOffset((current) => {
      const next = current + delta
      normalizeAfterMove(next)
      return next
    })
  }

  function goTo(index) {
    if (!shouldRotate) {
      setOffset(index)
      return
    }

    setAnimate(true)
    setOffset((current) => {
      const currentIndex = ((current % count) + count) % count
      let delta = index - currentIndex
      if (isArabic) {
        // Prefer the shorter path in the Arabic forward direction when tied.
        if (Math.abs(delta) > count / 2) delta -= Math.sign(delta || 1) * count
      } else if (Math.abs(delta) > count / 2) {
        delta -= Math.sign(delta || 1) * count
      }
      const next = current + delta
      normalizeAfterMove(next)
      return next
    })
  }

  useEffect(() => {
    if (!shouldRotate || paused) return undefined

    const timer = window.setInterval(() => {
      // LTR: left card → center (track moves right, offset decreases)
      // RTL: right card → center (track moves left, offset increases)
      moveBy(isArabic ? 1 : -1)
    }, INTERVAL_MS)

    return () => window.clearInterval(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps -- intentional interval on locale/pause/count
  }, [count, isArabic, paused, shouldRotate])

  const translateX = offset * STEP - STEP

  return (
    <div
      className="relative z-20 mx-auto mt-20 hidden w-full max-w-[1280px] min-[1024px]:block"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false)
      }}
    >
      {/* Fixed + off-screen so stacked clones cannot extend document scroll under the footer. */}
      <div
        ref={measureRef}
        className="pointer-events-none fixed top-0 -left-[10000px] z-[-1] w-[379px] opacity-0"
        aria-hidden="true"
      >
        {areas.map((area) => (
          <div key={`measure-${area.id}`} data-practice-measure="true" className="w-[379px]">
            <PracticeCard area={area} detailsLabel={detailsLabel} isArabic={isArabic} />
          </div>
        ))}
      </div>

      {/* Force LTR track geometry so page-level RTL does not reverse flex/transform math. */}
      <div dir="ltr" className="relative mx-auto overflow-hidden pt-24" style={{ width: VIEWPORT_WIDTH }}>
        <div
          className="flex will-change-transform"
          style={{
            gap: CARD_GAP,
            transform: `translate3d(-${translateX}px, 0, 0)`,
            transition: animate ? 'transform 700ms cubic-bezier(0.22, 1, 0.36, 1)' : 'none',
            // Room for middle card float (-2rem base + 14px peak from float-card).
            minHeight: cardHeight ? cardHeight + 16 : undefined,
          }}
        >
          {loop.map((area, index) => {
            const isCenter = index === offset
            return (
              <div
                key={`${area.id}-${index}`}
                dir={isArabic ? 'rtl' : 'ltr'}
                className={`relative w-[379px] shrink-0 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isCenter
                    ? 'z-30 -translate-y-8 motion-safe:animate-float-card'
                    : 'z-10 translate-y-0'
                }`}
                style={cardHeight ? { height: cardHeight } : undefined}
              >
                <PracticeCard area={area} detailsLabel={detailsLabel} isArabic={isArabic} />
              </div>
            )
          })}
        </div>
      </div>

      <DesktopDots
        count={count}
        active={activeDot}
        onSelect={goTo}
        label={isArabic ? 'شرائح الخدمات' : 'Service slides'}
      />
    </div>
  )
}

export default function PracticeAreasCarousel({ areas = [], detailsLabel, isArabic = false }) {
  if (!areas.length) return null

  return (
    <>
      <DesktopPracticeCarousel areas={areas} detailsLabel={detailsLabel} isArabic={isArabic} />

      <div className="relative z-20 mx-auto mt-12 max-w-[1280px] min-[1024px]:hidden">
        <MobileAutoCarousel intervalMs={INTERVAL_MS} slideClassName="h-full">
          {areas.map((area) => (
            <PracticeCard key={area.id} area={area} detailsLabel={detailsLabel} isArabic={isArabic} />
          ))}
        </MobileAutoCarousel>
      </div>
    </>
  )
}
