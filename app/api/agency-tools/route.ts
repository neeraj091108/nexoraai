
import { NextResponse } from "next/server";
import OpenAI from "openai";
import { createClient } from "@supabase/supabase-js";

export const runtime = "nodejs";

type QuotaData = {
  allowed: boolean;
  plan: "free" | "pro";
  used: number;
  limit: number;
  remaining: number;
  resets_at: string;
};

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

    // Validate the selected tool.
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
    const supabaseKey =
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

    if (!apiKey || !supabaseUrl || !supabaseKey) {
      console.error("Environment variable check:", {
  hasOpenAIKey: Boolean(apiKey),
  hasSupabaseUrl: Boolean(supabaseUrl),
  hasSupabasePublishableKey: Boolean(supabaseKey),
});

      return NextResponse.json(
        {
          error:
            "Server configuration is incomplete. Check your environment variables.",
        },
        { status: 500 }
      );
    }

    // Create a Supabase client using the signed-in user's token.
    const supabase = createClient(
      supabaseUrl,
      supabaseKey,
      {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
          detectSessionInUrl: false,
        },
        global: {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        },
      }
    );

    // Verify the signed-in user.
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser(accessToken);

    if (authError || !user) {
      return NextResponse.json(
        {
          error:
            "Your session is invalid or expired. Please sign in again.",
        },
        { status: 401 }
      );
    }

    // Reserve one generation from the shared monthly allowance.
    const { data: quotaData, error: quotaError } =
      await supabase.rpc("consume_generation");

    if (quotaError || !quotaData) {
      console.error("NEXORA quota error:", quotaError?.message);

      return NextResponse.json(
        {
          error:
            "Unable to check your monthly usage. Please try again.",
        },
        { status: 500 }
      );
    }

    const quota = quotaData as QuotaData;

    // Stop if the user has reached the monthly limit.
    if (!quota.allowed) {
      return NextResponse.json(
        {
          error: "Your monthly generation limit has been reached.",
          usage: quota,
        },
        { status: 429 }
      );
    }

    // Create instructions for the selected agency tool.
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

    let content = "";

    // Generate content and refund the reservation if AI fails.
    try {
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

      content = response.output_text?.trim() || "";

      if (!content) {
        throw new Error("EMPTY_AI_RESPONSE");
      }
    } catch (aiError) {
      const { error: releaseError } =
        await supabase.rpc("release_generation");

      if (releaseError) {
        console.error(
          "NEXORA usage refund error:",
          releaseError.message
        );
      }

      console.error("NEXORA OpenAI generation error:", aiError);

      if (
        aiError instanceof OpenAI.APIError &&
        aiError.status === 429
      ) {
        return NextResponse.json(
          {
            error:
              "The AI provider is temporarily unavailable or its API quota has been reached. Your NEXORA generation allowance has been refunded.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json(
        {
          error:
            aiError instanceof Error &&
            aiError.message === "EMPTY_AI_RESPONSE"
              ? "The AI returned an empty response. Please try again."
              : "AI generation failed. Your generation allowance has been refunded. Please try again.",
        },
        { status: 502 }
      );
    }

    // Successful generation counts, even if the user does not save it.
    return NextResponse.json({
      content,
      format: toolFormats[tool],
      tool,
      usage: quota,
    });
  } catch (error) {
    console.error("Agency tools API error:", error);

    return NextResponse.json(
      {
        error:
          "Unable to generate content right now. Please try again.",
      },
      { status: 500 }
    );
  }
}
