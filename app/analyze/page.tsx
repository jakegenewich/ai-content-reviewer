"use client";

import { useState } from "react";

type ReviewResult = {
  score: number;
  suggestion: string;
  rewrite: string;
  hashtags: string[];
};

export default function Analyze() {
  const [platform, setPlatform] = useState("TikTok");
  const [caption, setCaption] = useState("");
  const [result, setResult] = useState<ReviewResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function onAnalyze(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ caption, platform }),
      });

      if (!res.ok) {
        const text = await res.text();
        setErrorMsg(`Error ${res.status}: ${text}`);
      } else {
        const data = await res.json();
        setResult(data.result as ReviewResult);
      }
    } catch (err) {
      setErrorMsg("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl py-12">
      <h1 className="text-3xl font-bold">Analyze a post</h1>
      <p className="mt-2 text-white/70">
        Paste your caption and choose a platform. Image/video upload coming soon.
      </p>

      <form onSubmit={onAnalyze} className="mt-6 space-y-4">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="md:col-span-2">
            <label className="text-sm text-white/70">Caption</label>
            <textarea
              className="mt-1 w-full rounded-xl border border-white/10 bg-neutral-900 p-3 outline-none focus:ring-2 focus:ring-indigo-500"
              rows={6}
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder='e.g., "POV: You finally fixed your Monday routine 😅 Here’s the 3-step plan…"'
              required
            />
          </div>
          <div>
            <label className="text-sm text-white/70">Platform</label>
            <select
              className="mt-1 w-full rounded-xl border border-white/10 bg-neutral-900 p-3 outline-none focus:ring-2 focus:ring-indigo-500"
              value={platform}
              onChange={(e) => setPlatform(e.target.value)}
            >
              <option>TikTok</option>
              <option>Instagram</option>
              <option>YouTube Shorts</option>
              <option>X</option>
            </select>
            <button
              type="submit"
              className="mt-4 w-full rounded-xl bg-white px-5 py-3 font-medium text-neutral-900 hover:bg-white/90 disabled:opacity-60"
              disabled={loading || caption.length < 8}
            >
              {loading ? "Analyzing…" : "Analyze"}
            </button>
          </div>
        </div>
      </form>

      {/* Error */}
      {errorMsg && (
        <div className="mt-6 rounded-xl border border-red-500/30 bg-red-900/20 p-4 text-red-200 text-sm">
          {errorMsg}
        </div>
      )}

      {/* Result */}
      {result && (
        <div className="mt-8 grid gap-4">
          <div className="rounded-2xl border border-white/10 bg-neutral-900/40 p-6">
            <h2 className="text-xl font-semibold">AI Review</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              <div className="rounded-xl border border-white/10 bg-neutral-950 p-4">
                <div className="text-sm text-white/60 mb-1">Score</div>
                <div className="text-3xl font-bold">{result.score}/100</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-neutral-950 p-4 md:col-span-2">
                <div className="text-sm text-white/60 mb-1">Suggestion</div>
                <p className="text-white/80">{result.suggestion}</p>
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-white/10 bg-neutral-950 p-4">
              <div className="text-sm text-white/60 mb-1">Rewrite</div>
              <p className="text-white/90">{result.rewrite}</p>
            </div>

            <div className="mt-4 rounded-xl border border-white/10 bg-neutral-950 p-4">
              <div className="text-sm text-white/60 mb-1">Hashtags</div>
              <div className="flex flex-wrap gap-2">
                {result.hashtags.map((t) => (
                  <span key={t} className="rounded-lg border border-white/10 px-2 py-1 text-sm text-white/80">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


