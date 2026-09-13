export interface Reflection {
  _id?: string;

  completedDailyGoal: boolean;
  followedRoutine: boolean;
  learnedSomethingNew: boolean;

  mood: "Happy" | "Neutral" | "Sad";

  notes?: string;

  reflectionDate?: string;
}

const API_URL = "http://localhost:5000/api";

export async function getTodayReflection(
  token: string
) {
  const response = await fetch(
    `${API_URL}/reflection/today`,
    {
      method: "GET",

      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message ||
        "Failed to get today's reflection"
    );
  }

  return result;
}

export async function saveReflection(
  token: string,
  data: Reflection
) {
  const response = await fetch(
    `${API_URL}/reflection`,
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },

      body: JSON.stringify(data),
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message ||
        "Failed to save reflection"
    );
  }

  return result;
}