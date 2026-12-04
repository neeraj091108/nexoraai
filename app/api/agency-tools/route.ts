
import { NextResponse } from "next/server";
import OpenAI from "openai";
import { createClient } from "@supabase/supabase-js";

export const runtime = "nodejs";

const toolFormats: Record<string, string> = {
  "social-captions": "Social media post",
  "ad-copy": "Ad copy",
  "seo-meta": "SEO meta description",
  "marketing-email": "Marketing email",
};

const allowedTones = [
  "Professional",
  "Friendly",
  "Persuasive",
  "Creative",
  "Informative",
  "Casual",
];

const allowedPlatforms = [
  "Instagram",
  "LinkedIn",
  "Facebook",
  "Google Ads",
  "Meta Ads",
  "Website",
  "Email",
];

export async function POST(request: Request) {
  try {
    const {
      tool,
      topic,
      platform,
      audience,
      tone,
      accessToken,
    } = await request.json();

    // Validate the request.
    if (
      typeof tool !== "string" ||
      !Object.hasOwn(toolFormats, tool)
    ) {
      return NextResponse.json(
        { error: "Please select a valid agency tool." },
        { status: 400 }
      );
    }

    if (
      typeof topic !== "string" ||
      !topic.trim() ||
      topic.length > 2000
    ) {
      return NextResponse.json(
        { error: "Enter a topic between 1 and 2000 characters." },
        { status: 400 }
      );
    }

    if (
      typeof accessToken !== "string" ||
      !accessToken.trim()
    ) {
      return NextResponse.json(
        { error: "Please sign in to generate content." },
        { status: 401 }
      );
    }

    const selectedPlatform =
      typeof platform === "string" &&
      allowedPlatforms.includes(platform)
        ? platform
        : "Website";

    const selectedTone =
      typeof tone === "string" &&
      allowedTones.includes(tone)
        ? tone
        : "Professional";

    const selectedAudience =
      typeof audience === "string"
        ? audience.slice(0, 300).trim()
        : "General audience";

    // Check required environment variables.
    const apiKey = process.env.OPENAI_API_KEY;
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

    if (!apiKey || !supabaseUrl || !supabaseAnonKey) {
      console.error("Required server environment variables are missing.");

      return NextResponse.json(
        { error: "Server configuration is incomplete. Check your environment variables." },
        { status: 500 }
      );
    }

    // Verify the signed-in Supabase user.
    const supabase = createClient(
      supabaseUrl,
      supabaseAnonKey,
      {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
          detectSessionInUrl: false,
        },
      }
    );

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser(accessToken);

    if (authError || !user) {
      return NextResponse.json(
        { error: "Your session is invalid or expired. Please sign in again." },
        { status: 401 }
      );
    }

    // Create the correct instructions for the selected tool.
    let instructions = "";

    switch (tool) {
      case "social-captions":
        instructions = `
Create engaging social media content.
Platform: ${selectedPlatform}
Include an appropriate opening hook, readable copy, and a relevant
call to action. Add suitable hashtags when useful.
Do not invent customer testimonials or unsupported claims.
`;
        break;

      case "ad-copy":
        instructions = `
Write persuasive advertising copy for ${selectedPlatform}.
Create a compelling headline, benefit-focused copy, and a clear
call to action. Avoid misleading promises and fabricated claims.
`;
        break;

      case "seo-meta":
        instructions = `
Create SEO metadata for a website page.
Return:
SEO title: ...
Meta description: ...
Suggested keywords: ...
Keep the title concise and the meta description suitable for search
results. Do not promise search rankings.
`;
        break;

      case "marketing-email":
        instructions = `
Write a professional marketing email.
Include:
Subject: ...
Preview text: ...
Email body: ...
Call to action: ...
Make the message useful, natural, and appropriate for the audience.
Do not invent discounts or business claims.
`;
        break;
    }

    const openai = new OpenAI({ apiKey });

    const response = await openai.responses.create({
      model: "gpt-4.1-mini",
      instructions: `
You are NEXORA AI, an assistant for digital marketing and web agencies.
Create original, client-ready marketing content.
Writing tone: ${selectedTone}
Target audience: ${selectedAudience}
${instructions}

Follow the user's topic, stay relevant, and return clean, usable text.
If important business details are missing, avoid inventing facts.
`,
      input: topic.trim(),
    });

    const content = response.output_text?.trim();

    if (!content) {
      return NextResponse.json(
        { error: "The AI returned an empty response. Please try again." },
        { status: 502 }
      );
    }

    // The Save button on the frontend handles database insertion.
    // This route generates content only, preventing duplicate history records.
    return NextResponse.json({
      content,
      format: toolFormats[tool],
      tool,
    });
  } catch (error) {
    console.error("Agency tools API error:", error);

    if (
      error instanceof OpenAI.APIError &&
      error.status === 429
    ) {
      return NextResponse.json(
        { error: "AI usage limit reached. Check your OpenAI API quota and billing." },
        { status: 429 }
      );
    }

    return NextResponse.json(
      { error: "Unable to generate content right now. Please try again." },
      { status: 500 }
    );
  }
}
