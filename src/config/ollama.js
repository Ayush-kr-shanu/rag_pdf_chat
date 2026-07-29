// const {ChatOllama} = require('@langchain/ollama');
const { ChatGroq } = require("@langchain/groq");
const path = require("node:path")
const dotenv = require("dotenv")

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const llm = new ChatGroq({
  apiKey: process.env.API_KEY,
  model: "qwen/qwen3.6-27b"
})

// const llm = new ChatOllama({
//   model: "qwen3",
//   temperature: 0,
// });

module.exports = {
  llm,
};