import OpenAI from "openai";
process.loadEnvFile(".env");

const client = new OpenAI();

const response = await client.responses.create({
  model: "gpt-5.5",
  input: "Explain API in simple words.",
});

console.log(response.output_text);
