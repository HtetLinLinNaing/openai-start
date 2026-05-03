import OpenAI from "openai";

process.loadEnvFile(".env");
const client = new OpenAI();

const text = process.argv[2];

const response = await client.responses.create({
  model: "gpt-5.5",
  instructions: "Explain like I am 5",
  input: text,
});

console.log(response.output_text);
