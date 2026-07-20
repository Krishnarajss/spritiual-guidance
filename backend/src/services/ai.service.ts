import axios from "axios";

const AI_BASE_URL = process.env.AI_SERVICE_URL || "http://127.0.0.1:8000";

export const askAI = async (
  question: string,
  userContext: any
) => {
  try {
    const response = await axios.post(`${AI_BASE_URL}/ask`, {
      question,
      userContext,
    });

    return response.data;
  } catch (error: any) {
    console.error("AI Service Error:", error.message);

    throw new Error("Failed to communicate with AI Service");
  }
};