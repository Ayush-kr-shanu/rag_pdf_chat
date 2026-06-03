const { QdrantClient } = require("@qdrant/js-client-rest");

const client = new QdrantClient({
  host: "localhost",
  port: 6333,
});

module.exports = {
  client,
};