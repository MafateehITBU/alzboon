import Link from 'next/link'
import heroPresence from '@/assets/images/about-hero-presence.jpg'
import { assetSrc } from '@/lib/utils/assetSrc'
import { withLocale } from '@/lib/i18n/paths'
import { HomeIcon } from '@/components/website/contact/contactIcons'

function ServicesHero({ locale = 'en', copy }) {
  const isArabic = locale === 'ar'

  return (
    <section className="relative overflow-hidden bg-[#06252C]" aria-labelledby="services-hero-title">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <img
          src={assetSrc(heroPresence)}
          alt=""
          width="1024"
          height="576"
          className={`absolute inset-0 h-full w-full object-cover blur-[2.5px] max-[1023px]:object-[60%_center] max-[767px]:object-center ${
            isArabic
              ? 'origin-center scale-105 -scale-x-105 object-left max-[1023px]:object-[40%_center]'
              : 'scale-105 object-[72%_center]'
          }`}
        />
        <div className="absolute inset-0 bg-[rgba(8,42,48,0.42)] max-[1023px]:bg-[rgba(8,42,48,0.5)] max-[767px]:bg-[rgba(6,35,42,0.62)]" />
        <div
          className={`absolute inset-0 max-[767px]:from-[rgba(6,35,42,0.78)] ${
            isArabic
              ? 'bg-gradient-to-l from-[rgba(6,35,42,0.72)] via-[rgba(6,35,42,0.38)] to-transparent'
              : 'bg-gradient-to-r from-[rgba(6,35,42,0.72)] via-[rgba(6,35,42,0.38)] to-transparent'
          }`}
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_78%_35%,rgba(226,188,86,0.12),transparent_42%)] max-[767px]:opacity-70" />
      </div>

      <div className="relative mx-auto w-full max-w-[1440px] px-[80px] pt-14 pb-20 max-[1439px]:px-10 max-[1023px]:px-8 max-[1023px]:pt-10 max-[1023px]:pb-14 max-[767px]:px-5 max-[767px]:pt-8 max-[767px]:pb-10">
        <nav
          className="flex items-center gap-1.5 font-jakarta text-[10px] font-medium tracking-[0.14em] uppercase text-white/50"
          aria-label="Breadcrumb"
        >
          <Link
            href={withLocale('/', locale)}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
          >
            <HomeIcon className="h-3.5 w-3.5" />
            {copy?.breadcrumbHome || 'HOME'}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-semibold text-[#BBA97A]">{copy?.breadcrumbCurrent || 'SERVICES'}</span>
        </nav>

        <p className="mt-10 font-abu text-[13px] leading-4 font-bold tracking-[1.4px] text-[#BBA97A] uppercase max-[1023px]:mt-8">
          {copy?.listingEyebrow || 'Our Services'}
        </p>

        <h1
          id="services-hero-title"
          className="mt-4 max-w-[820px] font-abu text-[48px] leading-[1.1] font-normal tracking-[-0.9px] text-white max-[1439px]:text-[42px] max-[1023px]:text-[34px] max-[767px]:text-[28px] max-[767px]:tracking-normal"
        >
          {copy?.listingTitle || copy?.megaHeading || 'Our Services'}
        </h1>
        {copy?.listingBody ? (
          <p className="mt-5 max-w-[640px] font-abu text-[17px] leading-7 font-normal text-white/72 max-[767px]:mt-4 max-[767px]:text-[15px] max-[767px]:leading-6">
            {copy.listingBody}
          </p>
        ) : null}
      </div>
    </section>
  )
}

export default ServicesHero
