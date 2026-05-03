import OpenAI from "openai";

process.loadEnvFile(".env");

const client = new OpenAI();

const text = "Machine learning helps computers learn from data.";

const response = await client.responses.create({
  model: "gpt-5.5",
  instructions: "Analyze the text.",
  input: text,
  text: {
    format: {
      type: "json_schema",
      name: "analysis",
      schema: {
        type: "object",
        properties: {
          summary: { type: "string" },
          keywords: {
            type: "array",
            items: { type: "string" },
          },
          sentiment: {
            type: "string",
            enum: ["positive", "negative"],
          },
          length: { type: "number" },
        },
        required: ["summary", "keywords", "sentiment", "length"],
        additionalProperties: false,
      },
      strict: true,
    },
  },
});

console.log(response.output_text);
