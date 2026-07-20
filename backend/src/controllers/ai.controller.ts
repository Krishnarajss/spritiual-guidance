import { Request, Response } from "express";
import { askAI } from "../services/ai.service";

export const askQuestion = async (
  req: Request,
  res: Response
) => {
  try {

    const { question } = req.body;

    if (!question) {
      return res.status(400).json({
        success: false,
        message: "Question is required",
      });
    }

    // Replace this with real MongoDB data later
    const userContext = {
      occupation: "Student",
      studyHours: 5,
      sleepHours: 6,
      focusScore: 72,
      reflection: "I procrastinated today.",
    };

    const aiResponse = await askAI(question, userContext);

    return res.status(200).json({
      success: true,
      data: aiResponse,
    });

  } catch (error) {

    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });

  }
};