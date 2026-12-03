import SiteShell from '@/components/website/SiteShell'
import AboutHero from '@/components/website/about/AboutHero'
import AboutFounder from '@/components/website/about/AboutFounder'
import AboutConsultation from '@/components/website/about/AboutConsultation'
import AwwadExperience from '@/components/website/awwad/AwwadExperience'

export default function AwwadPageView({ locale, messages, contact, services }) {
  const copy = messages?.awwad || {}

  return (
    <SiteShell locale={locale} messages={messages} contact={contact} services={services}>
      <AboutHero locale={locale} copy={copy} />
      <AboutFounder copy={copy} />
      <AwwadExperience copy={copy} />
      <AboutConsultation locale={locale} copy={copy} contact={contact} />
    </SiteShell>
  )
}
