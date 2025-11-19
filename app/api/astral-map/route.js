import OpenAI from "openai";
import { NextResponse } from "next/server";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// POST /api/astral-map
export async function POST(request) {
  try {
    const body = await request.json();
    const { prompt } = body;

    if (!prompt) {
      return NextResponse.json(
        { error: "Prompt é obrigatório." },
        { status: 400 }
      );
    }

    const response = await client.responses.create({
      model: "gpt-4o", // ajuste se quiser outro modelo
      input: prompt,
      max_output_tokens: 4000,
    });

    const text =
      response.output?.[0]?.content?.[0]?.text ||
      response.output_text ||
      "";

    const cleanText = text
      .replace(/```json\s*/g, "")
      .replace(/```\s*/g, "")
      .trim();

    const aiResult = JSON.parse(cleanText);

    return NextResponse.json({ aiResult });
  } catch (error) {
    console.error("Erro ao chamar OpenAI:", error);
    return NextResponse.json(
      { error: "Erro ao gerar interpretação astrológica" },
      { status: 500 }
    );
  }
}
