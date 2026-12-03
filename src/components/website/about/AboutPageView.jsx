import SiteShell from '@/components/website/SiteShell'
import AboutHero from '@/components/website/about/AboutHero'
import AboutStats from '@/components/website/about/AboutStats'
import AboutStory from '@/components/website/about/AboutStory'
import AboutConsultation from '@/components/website/about/AboutConsultation'

export default function AboutPageView({ locale, messages, contact, services }) {
  const copy = messages?.about || {}

  return (
    <SiteShell locale={locale} messages={messages} contact={contact} services={services}>
      <AboutHero locale={locale} copy={copy} />
      <AboutStats copy={copy} />
      <AboutStory locale={locale} copy={copy} />
      <AboutConsultation locale={locale} copy={copy} contact={contact} />
    </SiteShell>
  )
}
