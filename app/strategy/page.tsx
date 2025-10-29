export default function Strategy() {
  return (
    <div className="mx-auto max-w-3xl py-12">
      <h1 className="text-3xl font-bold">Your Strategy (demo)</h1>
      <p className="mt-2 text-white/70">
        After 2+ analyses, we’ll generate a weekly plan: posting times, formats, and topic pillars based on your results.
      </p>
      <div className="mt-6 rounded-2xl border border-white/10 bg-neutral-900/40 p-6">
        <ul className="list-disc pl-5 space-y-2 text-white/80">
          <li>Cadence: 3× per week — 1 meme, 1 tip, 1 story</li>
          <li>Best times: Tue/Thu 6–8pm, Sun 2–4pm (your audience)</li>
          <li>Hook style: short “POV” or “Stop scrolling” statements</li>
          <li>CTA: “Save for later” over generic “Follow” prompts</li>
        </ul>
      </div>
    </div>
  );
}
