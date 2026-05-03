import OpenAI from "openai";

process.loadEnvFile(".env");
const client = new OpenAI();

const text = "Machine learning helps computers learn from data.";

const response = await client.responses.create({
  model: "gpt-5.5",
  instructions: "You must return valid JSON only.",
  input: `
Summarize this text and give 5  keywords.

Text: ${text}

Return format:
{
  "summary": "...",
  "keywords": ["...", "...", "...", "...", "..."],
  "sentiment": "positive/negative",
  "length": 0
}
`,
});

console.log(response.output_text);
