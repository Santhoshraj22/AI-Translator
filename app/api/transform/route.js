import OpenAI from "openai";

function buildInstructions(mode, target, tone) {
  const base =
    "You are a helpful writing assistant. Be clear, concise, and your responses should be easily reusable. Do not add extra commentary.";

  if (mode === "summarize") {
    return `${base} Summarize the given text into a maximum of 5 bullet points.`;
  } 
  else if (mode === "rewrite") {
    return `${base} Rewrite the given text into a ${
      tone ? tone : "simple"
    } tone. Preserve the original meaning.`;
  } 
  else if (mode === "translate") {
    return `${base} Translate the given text to ${target}. Do not change names or products mentioned.`;
  }

  return base;
}

export async function POST(req) {
  try {
    const { input, mode, tone, target } = await req.json();

    const cleanedInput = input ? input.trim() : "";

    if (!cleanedInput) {
      return Response.json({ error: "Text Required" }, { status: 400 });
    }

    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    const aiResponse = await client.responses.create({
      model: "gpt-5-mini",
      instructions: buildInstructions(mode, target, tone),
      input: cleanedInput,
    });

    return Response.json({ output: aiResponse.output_text });

  } catch (err) {
    return Response.json({ error: "Server Error" }, { status: 500 });
  }
}

