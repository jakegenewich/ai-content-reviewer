export default function Home() {
  return (
    <div className="pb-20">
      {/* HERO */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
            AI Content Reviewer + Strategy Coach
          </span>
          <h1 className="mt-5 text-4xl font-bold tracking-tight md:text-6xl">
            Let AI review your post <span className="text-transparent bg-clip-text bg-gradient-to-br from-indigo-400 to-fuchsia-400">before</span> you hit publish.
          </h1>
          <p className="mt-5 text-lg text-white/70">
            Instant feedback, caption rewrites, hashtag picks, and a personalized posting plan.
          </p>
          <div className="mt-8 flex items-center justify-center gap-3">
            <a href="/analyze" className="rounded-xl bg-white text-neutral-900 px-5 py-3 font-medium hover:bg-white/90">
              Try it free
            </a>
            <a href="#features" className="rounded-xl border border-white/15 px-5 py-3 hover:bg-white/5">
              See how it works
            </a>
          </div>
          <div className="mt-10 rounded-2xl border border-white/10 bg-neutral-900/40 p-6">
            {/* Demo placeholder */}
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-neutral-950 p-4">
                <p className="text-sm text-white/60 mb-2">Caption</p>
                <div className="rounded-lg border border-white/10 bg-neutral-900 p-4 text-sm text-white/80">
                  “POV: You finally fixed your Monday routine 😅 Here’s the 3-step plan…”
                </div>
              </div>
              <div className="rounded-xl border border-white/10 bg-neutral-950 p-4">
                <p className="text-sm text-white/60 mb-2">AI Review</p>
                <ul className="list-disc pl-5 text-sm text-white/80 space-y-1">
                  <li>Engagement Score: <span className="font-semibold">82/100</span></li>
                  <li>Suggestion: Strong hook—make it punchier in the first 8 words.</li>
                  <li>Rewrite: “POV: Mondays got easy. Try this 3-step reset ⤵️”</li>
                  <li>Hashtags: #MondayReset #Productivity #CampusLife #Routine #StudyTok</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="mt-8">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
          {[
            { title: "Smart Content Review", desc: "Score your caption, tone, structure, and hook effectiveness in seconds." },
            { title: "AI Caption Rewrite", desc: "One-click rewrites in your voice to maximize retention and watch-time." },
            { title: "Hashtag Intelligence", desc: "Pick context-aware tags tuned for reach, not spam." },
            { title: "Personal Strategy Plan", desc: "Get posting times, weekly cadence, and niche guidance based on your data." },
            { title: "Progress Tracking", desc: "See your scores trend up as you learn what works." },
            { title: "Privacy First", desc: "You control your data. Export or delete anytime." },
          ].map((f) => (
            <div key={f.title} className="rounded-2xl border border-white/10 bg-neutral-900/40 p-6">
              <h3 className="text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-white/70 text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mt-16">
        <div className="mx-auto max-w-3xl rounded-2xl border border-white/10 bg-gradient-to-br from-indigo-500/20 to-fuchsia-500/20 p-8 text-center">
          <h3 className="text-2xl font-semibold">Stop guessing. Start growing.</h3>
          <p className="mt-2 text-white/70">Run 3 free reviews today. Upgrade anytime for unlimited analysis & strategy.</p>
          <a href="/analyze" className="mt-6 inline-block rounded-xl bg-white px-6 py-3 font-medium text-neutral-900 hover:bg-white/90">
            Analyze my next post
          </a>
        </div>
      </section>
    </div>
  );
}
