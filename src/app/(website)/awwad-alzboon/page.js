import AwwadPageView from '@/components/website/awwad/AwwadPageView'
import { absoluteUrl } from '@/lib/site/config'
import { loadPublicSiteData } from '@/lib/site/load-public'

export async function generateMetadata() {
  const site = await loadPublicSiteData('en')
  const title = site.messages.awwad.title
  const description = site.messages.awwad.metaDescription

  return {
    title,
    description,
    alternates: {
      canonical: '/awwad-alzboon',
      languages: { en: '/awwad-alzboon', ar: '/ar/awwad-alzboon' },
    },
    openGraph: {
      title,
      description,
      url: absoluteUrl('/awwad-alzboon'),
      type: 'profile',
    },
  }
}

export default async function AwwadPage() {
  const site = await loadPublicSiteData('en')
  return (
    <AwwadPageView
      locale={site.locale}
      messages={site.messages}
      contact={site.contact}
      services={site.services}
    />
  )
}
