import Link from 'next/link'
import { assetSrc } from '@/lib/utils/assetSrc'
import { withLocale } from '@/lib/i18n/paths'
import { assignServiceNavIcons } from '@/components/website/serviceNavIcons'

function shortenSummary(text, maxWords = 42) {
  if (typeof text !== 'string') return ''
  const cleaned = text.replace(/\s+/g, ' ').trim()
  if (!cleaned) return ''
  const words = cleaned.split(' ')
  if (words.length <= maxWords) return cleaned
  return `${words.slice(0, maxWords).join(' ')}…`
}

function formatIndex(index) {
  return String(index + 1).padStart(2, '0')
}

export function resolveServiceListingItems({ services = [], messages, locale = 'en' }) {
  const liveSource = (Array.isArray(services) ? services : []).filter(
    (service) => service?.slug && service?.name,
  )

  if (liveSource.length > 0) {
    const icons = assignServiceNavIcons(liveSource)
    return liveSource.map((service, index) => ({
      key: service.id || service.slug,
      slug: service.slug,
      name: service.name,
      summary: shortenSummary(service.summary),
      href: withLocale(`/services/${service.slug}`, locale),
      hasDetails: true,
      icon: icons[index],
    }))
  }

  const fallbacks = (
    messages?.services?.listingFallbacks ||
    messages?.home?.practice?.fallbacks ||
    []
  ).filter((item) => item?.id && item?.title)

  const icons = assignServiceNavIcons(fallbacks)
  return fallbacks.map((item, index) => ({
    key: item.id,
    slug: item.id,
    name: item.title,
    summary: shortenSummary(item.body || ''),
    href: withLocale('/contact', locale),
    hasDetails: false,
    icon: icons[index],
  }))
}

function ArrowIcon({ className = 'h-4 w-4' }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3 8h9.5M8.5 3.5 13 8l-4.5 4.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ServicesGrid({ locale = 'en', messages, services = [] }) {
  const copy = messages?.services || {}
  const items = resolveServiceListingItems({ services, messages, locale })
  const isArabic = locale === 'ar'

  if (items.length === 0) {
    return (
      <section className="bg-white px-[80px] py-20 max-[1439px]:px-10 max-[1023px]:px-8 max-[1023px]:py-14 max-[767px]:px-5 max-[767px]:py-10">
        <p className="mx-auto max-w-[720px] text-center font-abu text-[16px] leading-7 text-body">
          {copy.empty || 'No services are available yet.'}
        </p>
      </section>
    )
  }

  return (
    <section
      className="relative bg-white px-[80px] py-20 max-[1439px]:px-10 max-[1023px]:px-8 max-[1023px]:py-14 max-[767px]:px-5 max-[767px]:py-10"
      aria-labelledby="services-listing-title"
    >

      <div className="relative mx-auto grid w-full max-w-[1440px] grid-cols-[320px_minmax(0,1fr)] gap-8 max-[1100px]:grid-cols-1 max-[1100px]:gap-8">
        <aside className="max-[1100px]:static">
          <div className="sticky top-28 flex max-h-[calc(100vh-8.5rem)] flex-col overflow-hidden rounded-[18px] border border-[#E4DDD0] bg-white/90 shadow-[0_18px_40px_rgba(1,19,32,0.05)] backdrop-blur-sm max-[1100px]:max-h-none">
            <p
              id="services-listing-title"
              className="shrink-0 px-6 pt-6 pb-3 font-abu text-[13px] leading-4 font-bold tracking-[1.2px] text-gold uppercase max-[1100px]:px-5 max-[1100px]:pt-5"
            >
              {copy.browseServices || 'Browse services'}
            </p>
            <ol className="min-h-0 flex-1 space-y-1 overflow-y-auto overscroll-contain px-6 pb-6 [scrollbar-width:thin] [scrollbar-color:#3F8377_rgba(63,131,119,0.12)] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-[rgba(63,131,119,0.12)] [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-teal max-[1100px]:px-5 max-[1100px]:pb-5">
              {items.map((service, index) => (
                <li key={`nav-${service.key}`}>
                  <a
                    href={`#service-${service.slug}`}
                    className="group flex items-start gap-3 rounded-lg px-2.5 py-2.5 transition-colors hover:bg-[rgba(63,131,119,0.08)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
                  >
                    <span className="mt-0.5 font-jakarta text-[12px] leading-5 font-bold tracking-[0.08em] text-teal tabular-nums">
                      {formatIndex(index)}
                    </span>
                    <span className="font-abu text-[15px] leading-5 text-ink transition-colors group-hover:text-teal-deep">
                      {service.name}
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </aside>

        <div className="min-w-0 space-y-5 max-[767px]:space-y-4">
          {items.map((service, index) => {
            const ctaLabel = service.hasDetails
              ? copy.viewService || copy.viewDetails || 'View service'
              : copy.enquireCta || messages?.nav?.contact || 'Contact Us'

            return (
              <article
                key={service.key}
                id={`service-${service.slug}`}
                className="scroll-mt-28 group relative overflow-hidden rounded-[22px] border border-[#E4DDD0] bg-white px-8 py-8 shadow-[0_14px_36px_rgba(1,19,32,0.04)] transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_44px_rgba(1,19,32,0.08)] max-[767px]:rounded-[18px] max-[767px]:px-5 max-[767px]:py-6"
              >
                <div
                  className={`pointer-events-none absolute top-0 h-full w-1.5 bg-[linear-gradient(180deg,#3F8377_0%,#BAA87A_100%)] ${
                    isArabic ? 'right-0' : 'left-0'
                  }`}
                  aria-hidden="true"
                />
                <div
                  className={`pointer-events-none absolute -top-10 font-abu text-[120px] leading-none font-bold text-[rgba(63,131,119,0.06)] select-none max-[767px]:text-[88px] ${
                    isArabic ? 'left-4' : 'right-4'
                  }`}
                  aria-hidden="true"
                >
                  {formatIndex(index)}
                </div>

                <div className="relative flex items-start gap-5 max-[767px]:gap-4">
                  <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[rgba(63,131,119,0.1)] transition-colors duration-300 group-hover:bg-[rgba(63,131,119,0.16)] max-[767px]:h-12 max-[767px]:w-12">
                    <img
                      src={assetSrc(service.icon.src)}
                      alt=""
                      width={service.icon.width}
                      height={service.icon.height}
                      className="object-contain"
                      style={{ width: service.icon.width, height: service.icon.height }}
                    />
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="font-jakarta text-[12px] leading-4 font-bold tracking-[0.14em] text-teal uppercase">
                        {formatIndex(index)}
                      </span>
                      <span className="hidden h-px w-8 bg-[#D9D0BF] sm:inline-block" aria-hidden="true" />
                      <span className="font-abu text-[13px] leading-4 tracking-[0.04em] text-muted">
                        {copy.listingEyebrow || copy.megaHeading || 'Our Services'}
                      </span>
                    </div>

                    <h2 className="mt-3 font-abu text-[28px] leading-[1.2] font-bold tracking-[-0.3px] text-ink max-[1023px]:text-[24px] max-[767px]:text-[22px] max-[767px]:tracking-normal">
                      {service.name}
                    </h2>

                    {service.summary ? (
                      <p className="mt-3 max-w-[640px] font-abu text-[16px] leading-7 text-body max-[767px]:text-[15px] max-[767px]:leading-6">
                        {service.summary}
                      </p>
                    ) : null}

                    <Link
                      href={service.href}
                      className="mt-6 inline-flex items-center gap-2 font-abu text-[15px] leading-5 font-bold text-teal-deep transition-colors hover:text-teal focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-teal"
                    >
                      {ctaLabel}
                      <ArrowIcon
                        className={`h-4 w-4 transition-transform duration-300 ${
                          isArabic
                            ? 'rotate-180 group-hover:-translate-x-1'
                            : 'group-hover:translate-x-1'
                        }`}
                      />
                    </Link>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default ServicesGrid
