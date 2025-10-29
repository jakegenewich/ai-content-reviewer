export default function Pricing() {
  const plans = [
    { name: "Free", price: "$0", features: ["3 reviews/week", "Basic rewrite", "Starter hashtags"] },
    { name: "Pro", price: "$9/mo", features: ["Unlimited reviews", "Tone-aware rewrite", "Strategy plan", "Download reports"] },
    { name: "Agency", price: "$25/mo", features: ["Multi-account", "Team workspace", "CSV export", "Priority support"] },
  ];
  return (
    <div className="mx-auto max-w-6xl py-12">
      <h1 className="text-center text-3xl font-bold">Simple pricing</h1>
      <p className="mt-2 text-center text-white/70">Start free. Upgrade anytime.</p>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {plans.map((p) => (
          <div key={p.name} className="rounded-2xl border border-white/10 bg-neutral-900/40 p-6">
            <h3 className="text-xl font-semibold">{p.name}</h3>
            <p className="mt-2 text-3xl font-bold">{p.price}</p>
            <ul className="mt-4 space-y-2 text-sm text-white/80">
              {p.features.map((f) => <li key={f}>• {f}</li>)}
            </ul>
            <a href="/analyze" className="mt-6 inline-block w-full rounded-xl bg-white px-4 py-2 text-center font-medium text-neutral-900 hover:bg-white/90">
              {p.name === "Free" ? "Get started" : "Choose plan"}
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
