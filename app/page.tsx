export default function Page() {
  const faqs = [
    {
      q: 'Which analytics tools does it connect to?',
      a: 'Google Analytics, Mixpanel, Amplitude, and Stripe out of the box. More integrations added monthly.'
    },
    {
      q: 'How does the AI narrative generation work?',
      a: 'We pull your metric deltas, feed them into a fine-tuned model trained on thousands of investor updates, and return a polished narrative you can copy-paste or customize.'
    },
    {
      q: 'Can I customize the narrative templates?',
      a: 'Yes. You can edit tone, length, and structure. Save custom templates for each investor or board audience.'
    }
  ]

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          For Startup Founders
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Turn metrics into{' '}
          <span className="text-[#58a6ff]">investor-ready</span>{' '}
          narrative updates
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Connect Google Analytics, Mixpanel, or Stripe. Our AI reads your metric changes and writes the narrative so you stop staring at a blank doc before every investor update.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start for $39 / mo
        </a>
        <p className="mt-3 text-xs text-[#484f58]">No credit card required to connect your first integration.</p>

        {/* Social proof strip */}
        <div className="mt-14 grid grid-cols-3 gap-6 border border-[#21262d] rounded-xl p-6 bg-[#161b22]">
          {[['2 min', 'avg time to first narrative'], ['10+', 'metric integrations'], ['500+', 'founders using it']].map(([stat, label]) => (
            <div key={label}>
              <div className="text-2xl font-bold text-[#58a6ff]">{stat}</div>
              <div className="text-xs text-[#8b949e] mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <h2 className="text-center text-2xl font-bold text-white mb-8">Simple pricing</h2>
        <div className="border border-[#58a6ff] rounded-xl p-8 bg-[#161b22] text-center">
          <div className="text-sm text-[#58a6ff] font-semibold uppercase tracking-widest mb-2">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$39</div>
          <div className="text-[#8b949e] text-sm mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              'Unlimited narrative generations',
              'Google Analytics, Mixpanel, Stripe',
              'Custom narrative templates',
              'Investor update email export',
              'Priority support'
            ].map(f => (
              <li key={f} className="flex items-start gap-2">
                <span className="text-[#58a6ff] mt-0.5">&#10003;</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors"
          >
            Get started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-center text-2xl font-bold text-white mb-8">FAQ</h2>
        <div className="space-y-4">
          {faqs.map(({ q, a }) => (
            <div key={q} className="border border-[#21262d] rounded-lg p-5 bg-[#161b22]">
              <div className="font-semibold text-white mb-2">{q}</div>
              <div className="text-sm text-[#8b949e]">{a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#484f58]">
        &copy; {new Date().getFullYear()} Narrative. All rights reserved.
      </footer>
    </main>
  )
}
