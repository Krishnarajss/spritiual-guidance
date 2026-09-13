const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:5000/api";

export interface UserProfile {
  _id?: string;
  userId?: string;

  age?: number;

  workType?:
    | "Student"
    | "Working Professional"
    | "Business"
    | "Other";

  goals: string[];

  currentChallenges: string[];

  preferredPractices: string[];

  experienceLevel?:
    | "Beginner"
    | "Intermediate"
    | "Advanced";

  sleepTarget?: number;
}

export async function getProfile(token: string) {
  const response = await fetch(
    `${API_URL}/profile/get`,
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
      result.message || "Failed to fetch profile"
    );
  }

  return result;
}

export async function updateProfile(
  token: string,
  data: Partial<UserProfile>
) {
  const response = await fetch(
    `${API_URL}/profile/update`,
    {
      method: "PUT",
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
      result.message || "Failed to update profile"
    );
  }

  return result;
}