export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <div className="inline-block bg-[#58a6ff]/10 border border-[#58a6ff]/30 text-[#58a6ff] text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
          Aviation Analytics
        </div>
        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
          Your Logbook,{" "}
          <span className="text-[#58a6ff]">Decoded</span>
        </h1>
        <p className="text-lg md:text-xl text-[#8b949e] max-w-2xl mx-auto mb-10">
          Upload your pilot logbook and instantly unlock career insights, route analytics, and scheduling intelligence — built for airline pilots who fly smarter.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <a
            href={checkoutUrl}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3.5 rounded-lg text-base transition-colors"
          >
            Start Analyzing — $39/mo
          </a>
          <span className="text-[#8b949e] text-sm">No long-term contract. Cancel anytime.</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
          {[
            ["CSV & PDF", "Logbook import"],
            ["Auto-parsed", "Flight validation"],
            ["Route maps", "Visual analytics"],
            ["Career stats", "Optimization"],
          ].map(([title, sub]) => (
            <div key={title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-4">
              <div className="text-[#58a6ff] font-semibold text-sm mb-1">{title}</div>
              <div className="text-[#8b949e] text-xs">{sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff]/40 rounded-2xl p-8 text-center shadow-lg shadow-[#58a6ff]/5">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro Pilot</div>
          <div className="text-5xl font-bold text-white mb-1">$39</div>
          <div className="text-[#8b949e] text-sm mb-8">/month · billed monthly</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited logbook uploads (CSV & PDF)",
              "Automated data parsing & validation",
              "Interactive analytics dashboard",
              "Route preference & frequency maps",
              "Career milestone tracking",
              "Scheduling pattern insights",
              "Priority email support",
            ].map((feat) => (
              <li key={feat} className="flex items-start gap-3 text-sm">
                <span className="text-[#58a6ff] mt-0.5 shrink-0">✓</span>
                <span className="text-[#c9d1d9]">{feat}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3.5 rounded-lg text-base transition-colors"
          >
            Get Started Now
          </a>
          <p className="text-[#8b949e] text-xs mt-4">Secure checkout via Lemon Squeezy. Cancel anytime.</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            [
              "What logbook formats are supported?",
              "We support CSV exports from all major electronic logbook apps (ForeFlight, LogTen, MyFlightbook) as well as PDF scans of paper logbooks.",
            ],
            [
              "Is my flight data secure?",
              "Yes. All uploads are encrypted in transit and at rest. Your data is never shared with third parties and you can delete it at any time.",
            ],
            [
              "Can I cancel my subscription?",
              "Absolutely. Cancel anytime from your account dashboard with no cancellation fees. You retain access until the end of your billing period.",
            ],
          ].map(([q, a]) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <div className="font-semibold text-white mb-2 text-sm">{q}</div>
              <div className="text-[#8b949e] text-sm leading-relaxed">{a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-[#8b949e] text-xs">
        © {new Date().getFullYear()} Pilot Logbook Analyzer. All rights reserved.
      </footer>
    </main>
  );
}
