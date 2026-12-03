import SiteShell from '@/components/website/SiteShell'
import Consultation from '@/components/website/home/Consultation'
import ServicesHero from '@/components/website/services/ServicesHero'
import ServicesGrid from '@/components/website/services/ServicesGrid'

export default function ServicesPageView({ locale, messages, contact, services = [] }) {
  const copy = messages?.services || {}

  return (
    <SiteShell locale={locale} messages={messages} contact={contact}>
      <ServicesHero locale={locale} copy={copy} />
      <ServicesGrid locale={locale} messages={messages} services={services} />
      <Consultation locale={locale} messages={messages} contact={contact} />
    </SiteShell>
  )
}
