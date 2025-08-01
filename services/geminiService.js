const { ChatGoogleGenerativeAI } = require("@langchain/google-genai");

exports.askGemini = async (context, question) => {
    const model = new ChatGoogleGenerativeAI({
        model: "gemini-pro",
        apiKey: process.env.GEMINI_API_KEY,
    });
    const response = await model.invoke(`${context}\n\nQuestion: ${question}`);
    return response.content;
};