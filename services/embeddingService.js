const { GoogleGenerativeAIEmbeddings } = require("@langchain/google-genai");
const { MemoryVectorStore } = require("langchain/vectorstores/memory");
const { Document } = require("langchain/document");

exports.createStore = async (texts) => {
    const docs = texts.map((text) => new Document({ pageContent: text }));
    const embeddings = new GoogleGenerativeAIEmbeddings();
    const store = await MemoryVectorStore.fromDocuments(docs, embeddings);
    return store;
};

exports.queryStore = async (store, query) => {
    const results = await store.similaritySearch(query, 3);
    return results.map((doc) => doc.pageContent).join("\n");
};