const fs = require("fs");
const { PDFParse } = require("pdf-parse");
const axios = require("axios");
const { client } = require("../config/qdrant");
const { chunkText, getEmbedding } = require("../utils/embed");

const uploadPdf = async (req, res) => {
    try {
        const filePath = req.file.path;

        const dataBuffer = fs.readFileSync(filePath);
        const data = new PDFParse({
            data: dataBuffer,
        });
        let text = await data.getText();
        text = text.text

        const chunks = await chunkText(text);
        const embedding = await getEmbedding(chunks);
        const points = chunks.map(
            (chunk, index) => ({
                id: Date.now() + index,
                vector: embedding[index],
                payload: {
                    text: chunk,
                    fileName: req.file.originalname,
                    chunkIndex: index,
                },
            })
        );
        console.log("Upserting points to Qdrant:", points);

        await client.upsert("pdf_chat", {
            wait: true,
            points,
        });
        fs.unlinkSync(filePath);
        res.json({ message: "PDF processed and indexed successfully" });
    } catch (error) {
        console.error("Error processing PDF:", error);
        res.status(500).json({ error: "Failed to process PDF" });
    }
};

module.exports = {
    uploadPdf,
};