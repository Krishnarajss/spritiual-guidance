const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:5000/api";

export interface AskResponse {
  success: boolean;
  data: {
    answer: string;

    sources: {
      id: string;
      chapter: number;
      verse: number;
    }[];
  };
}

export async function askQuestion(
  token: string,
  question: string
): Promise<AskResponse> {
  const response = await fetch(
    `${API_URL}/ai/ask`,
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },

      body: JSON.stringify({
        question,
      }),
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message ||
        "Failed to get an answer"
    );
  }

  return result;
}