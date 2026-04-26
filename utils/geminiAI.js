import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config()


// SDK auto-reads process.env.GEMINI_API_KEY
// console.log("Gemini API Key: " , process.env.GEMINI_API_KEY)
const Gemini = new GoogleGenAI({
    apiKey : process.env.GEMINI_API_KEY 
});

const categoryAIGeneration = async (description)=>{
    try {

        const prompt = `You are a strict data-categorization API for a banking system. Read the following customer complaint and categorize it using strictly 1 to 3 words (e.g., Credit Card Fraud, ATM Failure, Login Issue, Branch Service etc). 

        Rules:
        1. Do NOT include any other text, explanations, punctuation, or pleasantries. 
        2. Output in Title Case.
        3. If the complaint is gibberish or cannot be understood, strictly output "General".
        4. If the complaint indicates fraud , scam , unauthorized transaction , or suspicious activity , the category MUST include the word "Fraud".

        Complaint: ${description}`;

        // gemini-3-flash-preview
        const geminiResponse = await Gemini.models.generateContent({
            model : "gemini-2.5-flash" ,
            contents : prompt
        })

        console.log("geminiResponse: " , geminiResponse);
        return geminiResponse.text

    }
    catch (error) {
        console.log("AI made this error: " , error.message);
        return "General"
    }
}

export default categoryAIGeneration;