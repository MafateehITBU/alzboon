import AwwadPageView from '@/components/website/awwad/AwwadPageView'
import { absoluteUrl } from '@/lib/site/config'
import { loadPublicSiteData } from '@/lib/site/load-public'

export async function generateMetadata() {
  const site = await loadPublicSiteData('ar')
  const title = site.messages.awwad.title
  const description = site.messages.awwad.metaDescription

  return {
    title,
    description,
    alternates: {
      canonical: '/ar/awwad-alzboon',
      languages: { en: '/awwad-alzboon', ar: '/ar/awwad-alzboon' },
    },
    openGraph: {
      title,
      description,
      url: absoluteUrl('/ar/awwad-alzboon'),
      type: 'profile',
      locale: 'ar_AE',
    },
  }
}

export default async function ArabicAwwadPage() {
  const site = await loadPublicSiteData('ar')
  return (
    <AwwadPageView
      locale={site.locale}
      messages={site.messages}
      contact={site.contact}
      services={site.services}
    />
  )
}
