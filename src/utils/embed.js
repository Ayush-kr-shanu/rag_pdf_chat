const axios = require("axios");
const { OllamaEmbeddings } = require("@langchain/ollama");

async function chunkText(text, chunkSize = 1000, overlap = 200) {
  console.log("Chunking text...", text);
  const chunks = [];
  for (let i = 0; i < text.length; i += chunkSize - overlap) {
    chunks.push(text.slice(i, i + chunkSize));
  }

  return chunks;
}

async function getEmbedding(chunks) {
  try {
    const response = await axios.post("http://localhost:11434/api/embed", {
      model: "nomic-embed-text",
      input: chunks,
    });
    return response.data.embeddings;
  } catch (error) {
    console.error("Error fetching embeddings:", error);
    throw error;
  }
}

async function getEmbeddingForQuery(query) {
  try {
    const embeddingResponse = await axios.post(
      "http://localhost:11434/api/embed",
      {
        model: "nomic-embed-text",
        input: query,
      },
    );
    console.log(embeddingResponse.data.embeddings)
    return embeddingResponse.data.embeddings[0];
  } catch (error) {
    console.error("Error fetching embedding for query:", error);
    throw error;
  }
}

module.exports = {
  chunkText,
  getEmbedding,
  getEmbeddingForQuery,
};
