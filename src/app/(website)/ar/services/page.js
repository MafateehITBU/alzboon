import ServicesPageView from '@/components/website/services/ServicesPageView'
import { absoluteUrl } from '@/lib/site/config'
import { loadPublicSiteData } from '@/lib/site/load-public'

export async function generateMetadata() {
  const site = await loadPublicSiteData('ar')
  const title = site.messages.services.listingPageTitle || site.messages.nav.services
  const description = site.messages.services.listingMetaDescription || site.messages.services.listingBody

  return {
    title,
    description,
    alternates: {
      canonical: '/ar/services',
      languages: { en: '/services', ar: '/ar/services' },
    },
    openGraph: {
      title,
      description,
      url: absoluteUrl('/ar/services'),
      type: 'website',
      locale: 'ar_AE',
    },
  }
}

export default async function ArabicServicesPage() {
  const site = await loadPublicSiteData('ar')
  return (
    <ServicesPageView
      locale={site.locale}
      messages={site.messages}
      contact={site.contact}
      services={site.services}
    />
  )
}
