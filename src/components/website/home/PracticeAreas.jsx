import curve from '@/assets/images/practice-areas-curve.svg'
import { assetSrc } from '@/lib/utils/assetSrc'
import { withLocale } from '@/lib/i18n/paths'
import { assignServiceNavIcons } from '@/components/website/serviceNavIcons'
import PracticeAreasCarousel from '@/components/website/home/PracticeAreasCarousel'

function shortenBody(text, maxWords = 36) {
  if (typeof text !== 'string') return ''
  const cleaned = text.replace(/\s+/g, ' ').trim()
  if (!cleaned) return ''
  const words = cleaned.split(' ')
  if (words.length <= maxWords) return cleaned
  return `${words.slice(0, maxWords).join(' ')}…`
}

function resolvePracticeAreas({ services = [], messages, locale = 'en' }) {
  const copy = messages?.home?.practice || {}
  const live = (Array.isArray(services) ? services : []).filter(
    (service) => service?.slug && service?.name,
  )

  if (live.length > 0) {
    const icons = assignServiceNavIcons(
      live.map((service) => ({
        slug: service.slug,
        name: `${service.name || ''} ${service.summary || ''}`,
      })),
    )
    return live.map((service, index) => {
      const icon = icons[index]
      return {
        id: service.id || service.slug,
        eyebrow: '',
        title: service.name,
        body: shortenBody(service.summary || ''),
        icon: icon.src,
        iconWidth: icon.width,
        iconHeight: icon.height,
        href: withLocale(`/services/${service.slug}`, locale),
      }
    })
  }

  const fallbacks = copy.fallbacks || []
  const icons = assignServiceNavIcons(
    fallbacks.map((area) => ({
      slug: area.id,
      name: `${area.title || ''} ${area.body || ''} ${area.eyebrow || ''}`,
    })),
  )
  return fallbacks.map((area, index) => {
    const icon = icons[index]
    return {
      id: area.id,
      eyebrow: area.eyebrow,
      title: area.title,
      body: area.body,
      icon: icon.src,
      iconWidth: icon.width,
      iconHeight: icon.height,
      href: null,
    }
  })
}

function PracticeAreas({ locale = 'en', messages, services = [] }) {
  const copy = messages?.home?.practice || {}
  const detailsLabel = messages?.home?.forMoreDetails || 'For more details'
  const isArabic = locale === 'ar'
  const areas = resolvePracticeAreas({ services, messages, locale })

  return (
    <section
      className="relative min-h-[800px] overflow-x-clip bg-white px-20 pt-[52px] pb-20 max-[1439px]:min-h-0 max-[1439px]:px-10 max-[1023px]:px-8 max-[1023px]:pt-12 max-[1023px]:pb-14 max-[767px]:px-5 max-[767px]:pt-10 max-[767px]:pb-12"
      aria-labelledby="practice-title"
    >
      <img
        className="pointer-events-none absolute top-[220px] left-1/2 z-0 h-auto w-[min(1452px,120%)] -translate-x-1/2 max-[1023px]:hidden"
        src={assetSrc(curve)}
        alt=""
      />
      <div className="relative z-10 mx-auto max-w-[1280px]">
        <p className="flex items-center justify-center gap-4 font-abu text-[14px] leading-4 font-bold tracking-[0.55px] text-gold uppercase">
          <span className="h-0.5 w-[30px] bg-gold" />
          {copy.eyebrow || 'Disciplines & Retainers'}
          <span className="h-0.5 w-[30px] bg-gold" />
        </p>
        <h2
          id="practice-title"
          className="mx-auto mt-[18px] max-w-[640px] text-center font-abu text-[44px] leading-[1.15] font-normal tracking-[-0.5px] text-ink max-[1439px]:text-[38px] max-[1023px]:text-[34px] max-[767px]:text-[28px] max-[767px]:tracking-normal"
        >
          {copy.title || 'Awaad Alzboon Legal Practice Areas'}
        </h2>
        <p className="mx-auto mt-[22px] max-w-[640px] text-center font-abu text-[16px] leading-[24px] text-body-strong max-[767px]:text-sm max-[767px]:leading-[1.45]">
          {copy.description ||
            'At Awaad Alzboon Consultancy, we offer a comprehensive range of legal and administrative services, specifically designed to meet the needs of individuals and companies across 12 core disciplines.'}
        </p>
      </div>

      <PracticeAreasCarousel areas={areas} detailsLabel={detailsLabel} isArabic={isArabic} />
    </section>
  )
}

export default PracticeAreas
