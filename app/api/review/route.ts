import { NextResponse } from "next/server";
import OpenAI, { APIError } from "openai";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

type BoostlyReview = {
  score: number;             // 0-100
  suggestion: string;        // one concise improvement
  rewrite: string;           // short rewrite
  hashtags: string[];        // 3-6 tags, no '#'-less items
};

export async function POST(req: Request) {
  try {
    const { caption, platform } = await req.json();
    if (!caption || !platform) {
      return NextResponse.json({ error: "Missing caption or platform." }, { status: 400 });
    }

    const userPrompt = `
You are Boostly, a concise social media strategist.
Analyze the caption for ${platform}. Return ONLY a JSON object matching this TypeScript type:

{
  "score": number,                 // integer 0-100
  "suggestion": string,            // one punchy improvement
  "rewrite": string,               // short rewrite; same voice; hook up front
  "hashtags": string[]             // 3-6 relevant tags, each with a leading '#'
}

CAPTION: "${caption}"
`;

    async function callOnce() {
      const completion = await client.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: "Respond in compact, useful JSON. No extra text." },
          { role: "user", content: userPrompt },
        ],
        // Ask for JSON-formatted output
        response_format: { type: "json_object" },
        max_tokens: 300,
        temperature: 0.5,
      });

      const raw = completion.choices?.[0]?.message?.content ?? "{}";
      return JSON.parse(raw) as BoostlyReview;
    }

    let result: BoostlyReview;
    try {
      result = await callOnce();
    } catch (err: any) {
      // If quota/rate limit, graceful fallback with same schema
      if ((err as APIError)?.status === 429) {
        result = {
          score: 82,
          suggestion: "Lead with a benefit and tighten the first 8 words.",
          rewrite: "POV: Mondays hit hard—try this 2-minute reset ☕⚡",
          hashtags: ["#Boostly", "#CreatorTips", "#ContentStrategy", "#MondayMotivation"],
        };
      } else {
        throw err;
      }
    }

    return NextResponse.json({ result });
  } catch (err) {
    console.error("API error:", err);
    return NextResponse.json({ error: "Failed to analyze caption." }, { status: 500 });
  }
}

