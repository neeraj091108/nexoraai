
import OpenAI from "openai";
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const runtime = "nodejs";


export async function POST(request: Request) {
  try {
    const body = await request.json();

    const topic =
      typeof body.topic === "string" ? body.topic.trim() : "";
    const format =
      typeof body.format === "string"
        ? body.format
        : "Social media post";
    const tone =
      typeof body.tone === "string"
        ? body.tone
        : "Professional";
    const keywords =
      typeof body.keywords === "string"
        ? body.keywords.trim()
        : "";
    const accessToken =
      typeof body.accessToken === "string"
        ? body.accessToken
        : "";

    if (!topic || topic.length > 2000) {
      return NextResponse.json(
        { error: "Enter a topic of up to 2,000 characters." },
        { status: 400 }
      );
    }

    if (!accessToken) {
      return NextResponse.json(
        { error: "Please sign in before generating content." },
        { status: 401 }
      );
    }

    const apiKey = process.env.NVIDIA_API_KEY;
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey =
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "NVIDIA API configuration is missing." },
        { status: 500 }
      );
    }

    if (!supabaseUrl || !supabaseKey) {
      return NextResponse.json(
        { error: "Supabase configuration is missing." },
        { status: 500 }
      );
    }

    const nvidia = new OpenAI({
  apiKey,
  baseURL: "https://integrate.api.nvidia.com/v1",
});

    const allowedFormats = [
      "Social media post",
      "Blog introduction",
      "Ad copy",
      "Advertisement",
      "SEO meta description",
      "Marketing email",
      "Email",
    ];

    const allowedTones = [
      "Professional",
      "Friendly",
      "Persuasive",
      "Creative",
      "Casual",
    ];

    if (
      !allowedFormats.includes(format) ||
      !allowedTones.includes(tone)
    ) {
      return NextResponse.json(
        { error: "Please select a valid format and tone." },
        { status: 400 }
      );
    }

    const supabase = createClient(
      supabaseUrl,
      supabaseKey,
      {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
        },
        global: {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        },
      }
    );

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

    const response = await nvidia.chat.completions.create({
      model: "nvidia/nemotron-3.5-lightning-30b-a3b",
      messages: [
        {
          role: "system",
          content:
            "You are NEXORA, an expert marketing copywriter. " +
            "Create original, useful, high-quality marketing content. " +
            "Follow the requested format and tone. " +
            "Return finished content only.",
        },
        {
          role: "user",
          content:
            `Topic or business: ${topic}\n` +
            `Format: ${format}\n` +
            `Tone: ${tone}\n` +
            `Keywords: ${keywords || "Use relevant keywords naturally"}\n` +
            "Create the finished marketing content.",
        },
      ],
      temperature: 0.7,
      max_tokens: 1500,
      stream: false,
    });

    const content =
      response.choices[0]?.message?.content?.trim();

    if (!content || typeof content !== "string") {
      return NextResponse.json(
        { error: "The AI returned empty content. Please try again." },
        { status: 502 }
      );
    }

    const { data: savedItem, error: saveError } = await supabase
      .from("generated_content")
      .insert({
        user_id: user.id,
        topic,
        format,
        tone,
        content,
      })
      .select("id, topic, format, tone, content, created_at")
      .single();

    if (saveError) {
      console.error("NEXORA save error:", saveError.message);
      return NextResponse.json(
        {
          error:
            "Content was generated, but saving it failed. Please try again.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      content,
      savedItem,
      message: "Content generated and saved successfully.",
    });
  } catch (error) {
    console.error("NEXORA generation error:", error);

    const message =
      error instanceof Error
        ? error.message
        : "Unknown server error";

    return NextResponse.json(
      {
        error:
          process.env.NODE_ENV === "development"
            ? message
            : "Content generation failed. Please try again.",
      },
      { status: 500 }
    );
  }
}
