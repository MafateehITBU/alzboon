import { withLocale } from '@/lib/i18n/paths'
import { assignServiceNavIcons } from '@/components/website/serviceNavIcons'

function shortenSummary(text, maxWords = 40) {
  if (typeof text !== 'string') return ''
  const cleaned = text.replace(/\s+/g, ' ').trim()
  if (!cleaned) return ''
  const words = cleaned.split(' ')
  if (words.length <= maxWords) return cleaned
  return `${words.slice(0, maxWords).join(' ')}…`
}

export function resolveServiceListingItems({ services = [], messages, locale = 'en' }) {
  const liveSource = (Array.isArray(services) ? services : []).filter(
    (service) => service?.slug && service?.name,
  )

  if (liveSource.length > 0) {
    const icons = assignServiceNavIcons(
      liveSource.map((service) => ({
        slug: service.slug,
        name: `${service.name || ''} ${service.summary || ''}`,
      })),
    )
    return liveSource.map((service, index) => ({
      key: service.id || service.slug,
      slug: service.slug,
      name: service.name,
      summary: shortenSummary(service.summary),
      href: withLocale(`/services/${service.slug}`, locale),
      hasDetails: true,
      heroUrl: service.heroUrl || '',
      icon: icons[index],
    }))
  }

  const fallbacks = (
    messages?.services?.listingFallbacks ||
    messages?.home?.practice?.fallbacks ||
    []
  ).filter((item) => item?.id && item?.title)

  const icons = assignServiceNavIcons(
    fallbacks.map((item) => ({
      slug: item.id,
      name: `${item.title || ''} ${item.body || ''}`,
    })),
  )
  return fallbacks.map((item, index) => ({
    key: item.id,
    slug: item.id,
    name: item.title,
    summary: shortenSummary(item.body || ''),
    href: withLocale('/contact', locale),
    hasDetails: false,
    heroUrl: '',
    icon: icons[index],
  }))
}
