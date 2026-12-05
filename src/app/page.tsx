export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-neutral-800/80 backdrop-blur sticky top-0 z-20 bg-neutral-950/80">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#top" className="font-semibold tracking-tight text-lg flex items-center gap-2">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-600 text-xs font-bold text-white">
              M
            </span>
            <span>MultiMo</span>
          </a>
          <nav className="hidden sm:flex items-center gap-6 text-sm text-neutral-400">
            <a href="#models" className="hover:text-white transition-colors">
              Models
            </a>
            <a href="#features" className="hover:text-white transition-colors">
              Features
            </a>
            <a href="#pricing" className="hover:text-white transition-colors">
              Pricing
            </a>
          </nav>
          <a
            href="#launch"
            className="rounded-full bg-white text-neutral-950 px-4 py-1.5 text-sm font-medium hover:bg-neutral-200 transition-colors"
          >
            Get Early Access
          </a>
        </div>
      </header>

      <main id="top" className="flex-1">
        <section className="max-w-5xl mx-auto px-6 pt-20 pb-16 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-neutral-800 bg-neutral-900/70 px-3.5 py-1 text-xs text-neutral-300 mb-6">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Launching Soon · All Top AI Models in One Place
          </div>
          <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight text-white max-w-3xl mx-auto leading-[1.08]">
            World&apos;s Best AI Models &amp; Tools in One Subscription.
          </h1>
          <p className="mt-6 text-base sm:text-lg text-neutral-400 max-w-2xl mx-auto">
            Stop juggling multiple AI subscriptions. Switch seamlessly between frontier LLMs,
            compare responses side by side, and run automated workflows from a single workspace.
          </p>
          <div id="launch" className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="mailto:ghanshyam.chaklasiya@gmail.com?subject=MultiMo%20Early%20Access"
              className="rounded-full bg-indigo-600 px-6 py-3 text-sm font-medium text-white hover:bg-indigo-500 transition-colors"
            >
              Request Early Access
            </a>
            <a
              href="https://harshchaklaseeya.github.io/"
              className="rounded-full border border-neutral-800 bg-neutral-900 px-6 py-3 text-sm font-medium text-neutral-200 hover:border-neutral-700 transition-colors"
            >
              Built by Harsh Chaklasiya
            </a>
          </div>
        </section>

        <section id="models" className="max-w-5xl mx-auto px-6 py-12 border-t border-neutral-900">
          <h2 className="text-sm font-medium uppercase tracking-wider text-neutral-400 mb-6">
            Unified Model Access
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                name: "Frontier Reasoning",
                desc: "ChatGPT, Claude, and Gemini models side by side with shared context.",
              },
              {
                name: "Code & Automation",
                desc: "Dedicated coding assistants, prompt templates, and multi-step agent tools.",
              },
              {
                name: "Single Billing",
                desc: "One predictable subscription instead of paying $20/mo per provider.",
              },
            ].map((item) => (
              <div
                key={item.name}
                className="rounded-2xl border border-neutral-800/80 bg-neutral-900/40 p-6"
              >
                <h3 className="text-base font-medium text-white">{item.name}</h3>
                <p className="mt-2 text-sm text-neutral-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="features" className="max-w-5xl mx-auto px-6 py-12 border-t border-neutral-900">
          <h2 className="text-sm font-medium uppercase tracking-wider text-neutral-400 mb-6">
            Why MultiMo
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-neutral-300">
            <div className="rounded-2xl border border-neutral-800/80 bg-neutral-900/30 p-5">
              Compare answers across multiple models in one prompt.
            </div>
            <div className="rounded-2xl border border-neutral-800/80 bg-neutral-900/30 p-5">
              Fast, clean workspace built for developers, creators, and teams.
            </div>
          </div>
        </section>

        <section id="pricing" className="max-w-5xl mx-auto px-6 py-12 border-t border-neutral-900">
          <div className="rounded-2xl border border-indigo-500/30 bg-indigo-950/20 p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h2 className="text-xl font-semibold text-white">Ready for launch</h2>
              <p className="mt-1 text-sm text-neutral-400">
                Join the waitlist for early access and founder pricing.
              </p>
            </div>
            <a
              href="mailto:ghanshyam.chaklasiya@gmail.com?subject=MultiMo%20Waitlist"
              className="rounded-full bg-white text-neutral-950 px-5 py-2.5 text-sm font-medium hover:bg-neutral-200 transition-colors shrink-0"
            >
              Join Waitlist
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-neutral-900 py-8 text-center text-xs text-neutral-500">
        © {new Date().getFullYear()} MultiMo ·{" "}
        <a href="https://harshchaklaseeya.github.io/" className="hover:text-neutral-300 underline">
          Harsh Chaklasiya
        </a>
      </footer>
    </div>
  );
}
