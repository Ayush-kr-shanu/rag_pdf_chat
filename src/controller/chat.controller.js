const { llm } = require("../config/ollama");
const { client } = require("../config/qdrant");
const { getEmbeddingForQuery } = require("../utils/embed");

const chat = async (req, res) => {
  try {
    const { query } = req.body;
    const embedding = await getEmbeddingForQuery(query);

    const searchResult = await client.search("pdf_chat", {
      vector: embedding,
      limit: 10,
    });

    const filteredResults = searchResult.filter(item => item.score > 0.7);

    console.log(
      filteredResults.map((item) => ({
        score: item.score,
        chunk: item.payload.chunkIndex,
      })),
    );

    const context = filteredResults.map((item) => item.payload.text).join("\n\n");

    const prompt = `
You are a PDF assistant.

Answer ONLY from the provided context.

Dont make up any answer if the answer is not in the context.
Dont perform any calculation, just answer based on the context.

If answer is not in the context, say "Sorry, I don't know the answer to that question based on the provided context."

Context:
${context}

Question:
${query}
`;

    const response = await llm.invoke(prompt);
    res.json({ answer: response.content });
  } catch (error) {
    console.error("Error in chat:", error);
    res.status(500).json({ error: "Failed to process chat request" });
  }
};

module.exports = {
  chat,
};
