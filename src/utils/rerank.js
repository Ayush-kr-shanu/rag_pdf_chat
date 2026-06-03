const { llm } = require("../config/ollama");

async function reRank(question, chunks) {
  const prompt = `
Question:
${question}

Rank these chunks from most relevant to least relevant.

Return ONLY a JSON array.

Example:
[2,1,3]

Chunks:

${chunks
  .map(
    (chunk, index) =>
      `Chunk ${index + 1}:
${chunk.payload.text}`,
  )
  .join("\n\n")}
`;

  const response = await llm.invoke(prompt);

  try {
    return JSON.parse(response.content);
  } catch {
    return chunks.map((_, index) => index + 1);
  }
}

module.exports = {
  reRank,
};
