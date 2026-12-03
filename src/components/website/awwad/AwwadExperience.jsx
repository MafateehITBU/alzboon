function AwwadExperience({ copy }) {
  const highlights = copy?.experienceHighlights || []

  return (
    <section className="bg-[#F7F5F0]" aria-labelledby="awwad-experience-title">
      <div className="mx-auto max-w-[1440px] px-[80px] py-20 max-[1439px]:px-10 max-[1023px]:px-8 max-[1023px]:py-14 max-[767px]:px-5 max-[767px]:py-10">
        <div className="grid grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] items-start gap-14 max-[1023px]:grid-cols-1 max-[1023px]:gap-8">
          <div>
            <p className="flex items-center gap-3 font-abu text-[13px] leading-4 font-bold tracking-[0.55px] text-teal uppercase">
              <span className="h-px w-8 bg-teal" aria-hidden="true" />
              {copy?.experienceEyebrow || 'EXPERIENCE & ACHIEVEMENTS'}
            </p>
            <h2
              id="awwad-experience-title"
              className="mt-4 max-w-[520px] font-abu text-[34px] leading-[1.2] font-normal tracking-[-0.3px] text-ink max-[1439px]:text-[30px] max-[767px]:text-[26px]"
            >
              {copy?.experienceTitle || 'Practical Experience and an Institutional Perspective'}
            </h2>
            <div className="mt-6 max-w-[540px] space-y-4 font-abu text-[16px] leading-7 text-body max-[767px]:text-sm max-[767px]:leading-6">
              {copy?.experienceBody1 ? <p>{copy.experienceBody1}</p> : null}
              {copy?.experienceBody2 ? <p>{copy.experienceBody2}</p> : null}
            </div>
          </div>

          <ul className="grid list-none gap-4 p-0">
            {highlights.map((item, index) => (
              <li
                key={item.title || index}
                className="rounded-[16px] border border-[#E4DFD4] bg-white px-6 py-5 shadow-[0_10px_24px_rgba(1,19,32,0.04)] max-[767px]:px-5"
              >
                <div className="flex items-start gap-4">
                  <span className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[rgba(63,131,119,0.1)] font-georgia text-[15px] text-teal">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-abu text-[18px] leading-6 font-bold text-ink">{item.title}</h3>
                    {item.body ? (
                      <p className="mt-2 font-abu text-[14px] leading-6 text-body">{item.body}</p>
                    ) : null}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default AwwadExperience
