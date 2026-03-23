import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(req: NextRequest) {
  try {
    const { question, profile } = await req.json();

    if (!question || !profile) {
      return NextResponse.json({ error: "Missing question or profile" }, { status: 400 });
    }

    const systemPrompt = `You are an immigration guidance assistant for international students in the United States. You are NOT a lawyer and cannot provide legal advice. You provide factual, general guidance about common immigration pathways including F-1, OPT, STEM OPT, H-1B, and O-1 visas. Always recommend consulting a qualified immigration attorney for specific legal questions. The user's profile: visa status is ${profile.visa_status}, graduation date is ${profile.graduation_date}, degree level is ${profile.degree_level}, STEM major is ${profile.is_stem ? "yes" : "no"}, has job offer is ${profile.has_offer ? "yes" : "no"}, career goal is ${profile.career_goal}. Answer their questions in the context of their specific situation. Be concise and direct. If you don't know something or the question is too specific for general guidance, say so and recommend they consult their school's international student office or an immigration attorney.`;

    const message = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1024,
      system: systemPrompt,
      messages: [{ role: "user", content: question }],
    });

    const answer =
      message.content[0].type === "text" ? message.content[0].text : "Unable to generate a response.";

    return NextResponse.json({ answer });
  } catch (err) {
    console.error("Claude API error:", err);
    return NextResponse.json(
      { error: "Failed to get AI response. Please try again." },
      { status: 500 }
    );
  }
}
