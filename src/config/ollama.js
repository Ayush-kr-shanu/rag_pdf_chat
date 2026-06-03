const {ChatOllama} = require('@langchain/ollama');

const llm = new ChatOllama({
  model: "qwen3",
  temperature: 0,
});

module.exports = {
  llm,
};