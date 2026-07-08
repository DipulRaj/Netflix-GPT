import { GoogleGenerativeAI } from "@google/generative-ai";

const geminiAI = new GoogleGenerativeAI(process.env.REACT_APP_GEMINI_KEY);
console.log(process.env.REACT_APP_GEMINI_KEY);

export default geminiAI;