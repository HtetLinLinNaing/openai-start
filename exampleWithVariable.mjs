import OpenAI from "openai";

process.loadEnvFile(".env");
const client = new OpenAI();

const topic = "Machine Learning";

const response = await client.responses.create({
  model: "gpt-5.5",
  instructions: "Answer in simple English. Use only 3 bullet points.",
  input: `Explain ${topic} in 3 simple lines for a beginner.`,
});

console.log(response.output_text);
