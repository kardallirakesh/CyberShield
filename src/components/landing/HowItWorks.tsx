const FLOW_STEPS = [
  {
    code: '01',
    stage: 'Problem',
    title: 'Identify Incident',
    desc: 'Pick the incident category without creating an account or reading long articles.',
  },
  {
    code: '02',
    stage: 'Immediate Action',
    title: 'Do Now',
    desc: 'Follow numbered urgent steps to stop harm, block threats, or freeze transactions.',
  },
  {
    code: '03',
    stage: 'Evidence',
    title: 'Preserve Proof',
    desc: 'Use the checklist to save URLs, UTRs, and threat screenshots safely.',
  },
  {
    code: '04',
    stage: 'Report',
    title: 'Official Channels',
    desc: 'Direct links to cybercrime.gov.in, 1930, RBI CMS, StopNCII, Take It Down, and platforms.',
  },
  {
    code: '05',
    stage: 'Backup',
    title: 'If No Response',
    desc: 'Every primary route includes verified fallback and escalation instructions.',
  },
  {
    code: '06',
    stage: 'Recovery',
    title: 'Secure & Follow Up',
    desc: 'Lock down accounts, track complaint references, and access support helplines.',
  },
]

export function HowItWorks() {
  return (
    <section className="border-y border-white/10 bg-[#0e1420]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-8 sm:py-20">
        <div className="mb-8 max-w-2xl">
          <h2 className="text-2xl font-semibold text-white sm:text-4xl">
            How every response plan works
          </h2>
          <p className="mt-2 text-[16px] sm:text-[17px] text-slate-300">
            Every guide follows one clear sequence so you know what to do right now and what to do if a channel fails.
          </p>
        </div>

        <div className="grid gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FLOW_STEPS.map((item) => (
            <div
              key={item.code}
              className="rounded-2xl border border-white/10 bg-[#121824] p-6 space-y-2"
            >
              <span className="text-[13px] font-medium text-blue-300 block">
                {item.code} — {item.stage}
              </span>
              <h3 className="text-[19px] font-semibold text-white">{item.title}</h3>
              <p className="text-[15px] text-slate-300 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
