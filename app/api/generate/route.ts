
import OpenAI from "openai";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const apiKey = process.env.OPENAI_API_KEY;
     console.log("OpenAI API key loaded:", Boolean(apiKey));
     
    if (!apiKey) {
      return NextResponse.json(
        { error: "API key missing. Check your .env.local file." },
        { status: 500 }
      );
    }

    const body = await request.json();
    const topic =
      typeof body.topic === "string" ? body.topic.trim() : "";
    const format =
      typeof body.format === "string" ? body.format : "Social media post";
    const tone =
      typeof body.tone === "string" ? body.tone : "Professional";

    if (!topic || topic.length > 2000) {
      return NextResponse.json(
        { error: "Enter a topic of up to 2,000 characters." },
        { status: 400 }
      );
    }

    const allowedFormats = [
      "Social media post",
      "Blog introduction",
      "Advertisement",
      "Email",
    ];

    const allowedTones = [
      "Professional",
      "Friendly",
      "Persuasive",
      "Creative",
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

    const openai = new OpenAI({ apiKey });

    const response = await openai.responses.create({
      model: "gpt-4.1-mini",
      instructions:
        "You are NEXORA, an expert marketing copywriter. " +
        "Create original, useful marketing content for businesses. " +
        "Follow the requested format and tone.",
      input:
        `Topic or business: ${topic}\n` +
        `Format: ${format}\n` +
        `Tone: ${tone}\n` +
        "Return the finished content only.",
    });

    return NextResponse.json({
      content: response.output_text,
    });
  } catch (error) {console.error("NEXORA generation error:", error);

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

