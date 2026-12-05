'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import arrow from '@/assets/icons/icon-arrow-details.svg'
import { assetSrc } from '@/lib/utils/assetSrc'
import MobileAutoCarousel from '@/components/website/MobileAutoCarousel'

const DESKTOP_VISIBLE = 3
const INTERVAL_MS = 7000

function PracticeCard({ area, detailsLabel, isArabic = false }) {
  const arrowClassName = `h-[11px] w-[11px] ${isArabic ? 'rotate-180' : ''}`

  return (
    <article
      id={area.id}
      className="flex h-full min-h-[301px] scroll-mt-20 flex-col rounded-lg bg-card p-6 shadow-card"
    >
      <div className="grid h-12 w-12 place-items-center rounded bg-[rgba(63,131,119,0.1)]">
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
        className={`${area.eyebrow ? 'mt-2.5' : 'mt-[18px]'} font-abu text-[22px] leading-[28px] font-bold tracking-[1.5px] text-ink uppercase max-[767px]:text-[20px] max-[767px]:tracking-[0.5px]`}
      >
        {area.title}
      </h3>
      <p className="mt-3 font-abu text-[15px] leading-[22px] text-body-strong max-[767px]:text-sm max-[767px]:leading-[1.45]">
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

function DesktopPracticeCarousel({ areas, detailsLabel, isArabic }) {
  const [startIndex, setStartIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const shouldRotate = areas.length > DESKTOP_VISIBLE

  const visibleAreas = useMemo(() => {
    if (areas.length === 0) return []
    if (!shouldRotate) return areas

    const windowItems = []
    for (let offset = 0; offset < DESKTOP_VISIBLE; offset += 1) {
      windowItems.push(areas[(startIndex + offset) % areas.length])
    }
    return windowItems
  }, [areas, shouldRotate, startIndex])

  useEffect(() => {
    if (!shouldRotate || paused) return undefined

    const timer = window.setInterval(() => {
      setStartIndex((current) => (current + 1) % areas.length)
    }, INTERVAL_MS)

    return () => window.clearInterval(timer)
  }, [areas.length, paused, shouldRotate])

  const middleSlot = Math.min(1, Math.max(0, visibleAreas.length - 1))

  return (
    <div
      className="relative z-[1] mx-auto mt-24 hidden max-w-[1280px] min-[1024px]:block"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false)
      }}
    >
      <div className="grid grid-cols-[repeat(3,minmax(0,379px))] items-start justify-center gap-[23px]">
        {visibleAreas.map((area, index) => (
          <div
            key={area.id}
            className={
              index === middleSlot && visibleAreas.length >= 2
                ? '-translate-y-8 motion-safe:animate-float-card'
                : 'translate-y-0'
            }
          >
            <PracticeCard area={area} detailsLabel={detailsLabel} isArabic={isArabic} />
          </div>
        ))}
      </div>
    </div>
  )
}

export default function PracticeAreasCarousel({ areas = [], detailsLabel, isArabic = false }) {
  if (!areas.length) return null

  return (
    <>
      <DesktopPracticeCarousel areas={areas} detailsLabel={detailsLabel} isArabic={isArabic} />

      <div className="relative z-[1] mx-auto mt-12 max-w-[1280px] min-[1024px]:hidden">
        <MobileAutoCarousel intervalMs={INTERVAL_MS} slideClassName="h-full">
          {areas.map((area) => (
            <PracticeCard key={area.id} area={area} detailsLabel={detailsLabel} isArabic={isArabic} />
          ))}
        </MobileAutoCarousel>
      </div>
    </>
  )
}
