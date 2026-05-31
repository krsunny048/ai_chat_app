//how to talk with LLM
require("dotenv").config();
const { GoogleGenAI } = require("@google/genai");

async function main(msg) {
 const ai = new GoogleGenAI({
    apiKey: process.env.KEY
});
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: msg
  });

  return response.text;
}

module.exports=main;