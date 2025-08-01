const fs = require("fs");
const pdfParse = require("pdf-parse");
const { chunkText } = require("../utils/chunkText");

exports.parseAndChunk = async (pdfPath) => {
    const dataBuffer = fs.readFileSync(pdfPath);
    const pdfData = await pdfParse(dataBuffer);
    const chunks = chunkText(pdfData.text);
    return chunks;
};