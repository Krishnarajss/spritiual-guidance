const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:5000/api";

export interface Habit {
  _id?: string;
  userId?: string;

  studyTime: number;
  screenTime: number;
  exerciseTime: number;
  readingTime: number;
  meditationTime: number;
  sleepHours: number;

  studyTarget: number;
  screenTimeLimit: number;
  exerciseTarget: number;
  readingTarget: number;
  meditationTarget: number;
  sleepTarget: number;

  habitDate?: string;
}

export async function getTodayHabit(token: string) {
  const response = await fetch(
    `${API_URL}/habit/today`,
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
      result.message || "Failed to fetch today's habit"
    );
  }

  return result;
}

export async function createHabit(
  token: string,
  data: Habit
) {
  const response = await fetch(
    `${API_URL}/habit`,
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
      result.message || "Failed to create today's habit"
    );
  }

  return result;
}

export async function updateHabit(
  token: string,
  data: Partial<Habit>
) {
  const response = await fetch(
    `${API_URL}/habit/update`,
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
      result.message || "Failed to update today's habit"
    );
  }

  return result;
}

export async function getHabitHistory(
  token: string
) {
  const response = await fetch(
    `${API_URL}/habit/history`,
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
      result.message || "Failed to fetch habit history"
    );
  }

  return result;
}