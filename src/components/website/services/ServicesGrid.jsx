'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import arrow from '@/assets/icons/icon-arrow-details.svg'
import curve from '@/assets/images/practice-areas-curve.svg'
import { assetSrc } from '@/lib/utils/assetSrc'
import { resolveServiceListingItems } from '@/lib/service/listing'

function ServiceCard({ service, ctaLabel, isArabic, delayMs }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return undefined
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.18, rootMargin: '0px 0px -8% 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <article
      ref={ref}
      className={`group flex h-full min-h-[300px] flex-col rounded-lg bg-card p-6 shadow-card transition-[opacity,transform,box-shadow] duration-700 ease-out hover:-translate-y-1.5 hover:shadow-[0_22px_40px_-18px_rgba(1,19,32,0.28)] max-[767px]:min-h-0 ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
      }`}
      style={{ transitionDelay: visible ? `${delayMs}ms` : '0ms' }}
    >
      <div className="grid h-12 w-12 shrink-0 place-items-center rounded bg-[rgba(63,131,119,0.1)] transition-transform duration-500 group-hover:scale-105">
        <img
          src={assetSrc(service.icon.src)}
          alt=""
          width={service.icon.width}
          height={service.icon.height}
          className="object-contain motion-safe:group-hover:animate-service-icon-float"
          style={{ width: service.icon.width, height: service.icon.height }}
        />
      </div>

      <h3 className="mt-[18px] font-abu text-[18px] leading-6 font-bold tracking-[0.4px] text-ink transition-colors duration-300 group-hover:text-teal-deep max-[767px]:text-[16px]">
        <Link href={service.href} className="focus-visible:outline-teal">
          {service.name}
        </Link>
      </h3>

      {service.summary ? (
        <p className="mt-3 flex-1 font-abu text-[15px] leading-[22px] text-body-strong line-clamp-4 max-[767px]:text-sm max-[767px]:leading-[1.45]">
          {service.summary}
        </p>
      ) : (
        <div className="flex-1" />
      )}

      <Link
        href={service.href}
        className={`mt-auto inline-flex items-center gap-2 pt-[18px] font-abu text-[14px] leading-6 font-bold tracking-[1px] text-gold transition-colors hover:text-[#a89564] ${
          isArabic ? 'flex-row-reverse' : ''
        }`}
      >
        {ctaLabel}
        <img
          src={assetSrc(arrow)}
          alt=""
          width="11"
          height="11"
          className={`h-[11px] w-[11px] transition-transform duration-300 ${
            isArabic ? 'rotate-180 group-hover:-translate-x-1' : 'group-hover:translate-x-1'
          }`}
        />
      </Link>

      <span
        className={`mt-4 block h-0.5 w-10 scale-x-100 bg-gold/70 transition-transform duration-500 group-hover:scale-x-[2.2] group-hover:bg-teal ${
          isArabic ? 'origin-right' : 'origin-left'
        }`}
        aria-hidden="true"
      />
    </article>
  )
}

function ServicesGrid({ locale = 'en', messages, services = [] }) {
  const copy = messages?.services || {}
  const isArabic = locale === 'ar'
  const items = useMemo(
    () => resolveServiceListingItems({ services, messages, locale }),
    [services, messages, locale],
  )

  if (items.length === 0) {
    return (
      <section className="bg-white px-20 py-16 max-[1439px]:px-10 max-[1023px]:px-8 max-[767px]:px-5">
        <p className="mx-auto max-w-[640px] text-center font-abu text-[16px] leading-7 text-body">
          {copy.empty || 'No services are available yet.'}
        </p>
      </section>
    )
  }

  return (
    <section
      className="relative overflow-x-clip bg-white px-20 pt-[52px] pb-20 max-[1439px]:px-10 max-[1023px]:px-8 max-[1023px]:pt-12 max-[1023px]:pb-14 max-[767px]:px-5 max-[767px]:pt-10 max-[767px]:pb-12"
      aria-labelledby="services-catalog-title"
    >
      <img
        className="pointer-events-none absolute top-[200px] left-1/2 z-0 h-auto w-[min(1452px,120%)] -translate-x-1/2 max-[1023px]:hidden"
        src={assetSrc(curve)}
        alt=""
      />

      <div className="relative z-10 mx-auto max-w-[1280px]">
        <header className="mx-auto max-w-[640px] text-center">
          <p className="flex items-center justify-center gap-4 font-abu text-[14px] leading-4 font-bold tracking-[0.55px] text-gold uppercase">
            <span className="h-0.5 w-[30px] bg-gold" aria-hidden="true" />
            {copy.browseServices || 'Our Practice Areas'}
            <span className="h-0.5 w-[30px] bg-gold" aria-hidden="true" />
          </p>
          <h2
            id="services-catalog-title"
            className="mt-[18px] font-abu text-[44px] leading-[1.15] font-normal tracking-[-0.5px] text-ink max-[1439px]:text-[38px] max-[1023px]:text-[34px] max-[767px]:text-[28px] max-[767px]:tracking-normal"
          >
            {copy.sectionTitle || copy.listingTitle || 'Our Services'}
          </h2>
          {copy.sectionBody ? (
            <p className="mt-[22px] font-abu text-[16px] leading-6 text-body-strong max-[767px]:text-sm max-[767px]:leading-[1.45]">
              {copy.sectionBody}
            </p>
          ) : null}
        </header>

        <div className="mt-14 grid grid-cols-3 gap-[23px] max-[1100px]:grid-cols-2 max-[1100px]:gap-5 max-[767px]:mt-10 max-[767px]:grid-cols-1 max-[767px]:gap-4">
          {items.map((service, index) => {
            const ctaLabel = service.hasDetails
              ? copy.viewDetails || copy.viewService || 'View Details'
              : copy.enquireCta || messages?.nav?.contact || 'Contact Us'

            return (
              <ServiceCard
                key={service.key}
                service={service}
                ctaLabel={ctaLabel}
                isArabic={isArabic}
                delayMs={Math.min(index, 8) * 70}
              />
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default ServicesGrid
