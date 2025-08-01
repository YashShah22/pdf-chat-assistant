const pdfService = require("../services/pdfService");
const embeddingService = require("../services/embeddingService");
const geminiService = require("../services/geminiService");

let memoryVectorStore = null;

exports.uploadPDF = async (req, res) => {
    try {
        const pdfPath = req.file.path;
        const textChunks = await pdfService.parseAndChunk(pdfPath);
        memoryVectorStore = await embeddingService.createStore(textChunks);
        res.json({ message: "PDF processed and indexed." });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.askQuestion = async (req, res) => {
    try {
        const { question } = req.body;
        if (!memoryVectorStore) {
            return res.status(400).json({ error: "No PDF uploaded yet." });
        }
        const context = await embeddingService.queryStore(memoryVectorStore, question);
        const answer = await geminiService.askGemini(context, question);
        res.json({ answer });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};