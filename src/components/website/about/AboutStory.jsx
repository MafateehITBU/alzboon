import Link from 'next/link'
import { withLocale } from '@/lib/i18n/paths'
import { outlineButton } from '@/components/website/buttonStyles'

function AboutStory({ locale = 'en', copy }) {
  const pillars = copy?.storyPillars || []

  return (
    <section className="bg-white" aria-labelledby="about-story-title">
      <div className="mx-auto max-w-[1440px] px-[80px] pt-20 pb-16 max-[1439px]:px-10 max-[1023px]:px-8 max-[1023px]:pt-14 max-[1023px]:pb-12 max-[767px]:px-5 max-[767px]:pt-10 max-[767px]:pb-10">
        <div className="mx-auto max-w-[760px] text-center">
          <p className="flex items-center justify-center gap-3 font-abu text-[13px] leading-4 font-bold tracking-[0.55px] text-teal uppercase">
            <span className="h-px w-8 bg-teal" aria-hidden="true" />
            {copy?.storyEyebrow || 'OUR FIRM'}
            <span className="h-px w-8 bg-teal" aria-hidden="true" />
          </p>
          <h2
            id="about-story-title"
            className="mt-4 font-abu text-[36px] leading-[1.2] font-normal tracking-[-0.4px] text-ink max-[1439px]:text-[32px] max-[767px]:text-[26px]"
          >
            {copy?.storyTitle || 'A consultancy built for practical legal clarity'}
          </h2>
          {copy?.storyLead ? (
            <p className="mt-4 font-abu text-[16px] leading-7 text-body max-[767px]:text-sm max-[767px]:leading-6">
              {copy.storyLead}
            </p>
          ) : null}
        </div>

        <div className="mt-12 grid grid-cols-3 gap-5 max-[1023px]:grid-cols-1 max-[1023px]:gap-4">
          {pillars.map((pillar, index) => (
            <article
              key={pillar.title || index}
              className="group relative overflow-hidden rounded-[18px] border border-[#E6E2D8] bg-[#FBF9F5] px-6 py-7 transition-shadow duration-300 hover:shadow-[0_16px_34px_rgba(1,19,32,0.08)] max-[767px]:px-5 max-[767px]:py-6"
            >
              <span
                className="pointer-events-none absolute inset-y-0 start-0 w-[3px] bg-gold opacity-80"
                aria-hidden="true"
              />
              <p className="font-georgia text-[22px] leading-none text-gold tabular-nums">
                {String(index + 1).padStart(2, '0')}
              </p>
              <h3 className="mt-4 font-abu text-[22px] leading-7 font-bold text-ink max-[767px]:text-[20px]">
                {pillar.title}
              </h3>
              <p className="mt-3 font-abu text-[15px] leading-6 text-body max-[767px]:text-sm max-[767px]:leading-6">
                {pillar.body}
              </p>
            </article>
          ))}
        </div>

        {copy?.profileTeaserTitle ? (
          <div className="mt-14 overflow-hidden rounded-[20px] border border-line bg-[linear-gradient(135deg,#06252C_0%,#0B3A42_55%,#123F3A_100%)] px-8 py-8 max-[767px]:px-5 max-[767px]:py-6">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-[640px]">
                <p className="font-jakarta text-[12px] font-semibold tracking-[0.16em] text-gold uppercase">
                  {copy.profileTeaserEyebrow || 'CONSULTANT PROFILE'}
                </p>
                <h3 className="mt-3 font-abu text-[28px] leading-[1.2] font-normal text-white max-[767px]:text-[22px]">
                  {copy.profileTeaserTitle}
                </h3>
                {copy.profileTeaserBody ? (
                  <p className="mt-3 font-abu text-[15px] leading-6 text-white/70 max-[767px]:text-sm">
                    {copy.profileTeaserBody}
                  </p>
                ) : null}
              </div>
              <Link
                href={withLocale('/awwad-alzboon', locale)}
                className={`${outlineButton} border-gold text-gold hover:bg-[rgba(186,168,122,0.14)] max-[767px]:w-full`}
              >
                {copy.profileTeaserCta || 'Meet Awwad Alzboon'}
              </Link>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  )
}

export default AboutStory
