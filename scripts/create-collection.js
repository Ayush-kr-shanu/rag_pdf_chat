const { QdrantClient } = require("@qdrant/js-client-rest");

const client = new QdrantClient({
  host: "localhost",
  port: 6333,
});

async function main() {
  try {
    await client.createCollection("pdf_chat", {
      vectors: {
        size: 768,
        distance: "Cosine",
      },
    });

    console.log("Collection created");
  } catch (err) {
    console.log(err);
  }
}

main();