import { Request, Response } from "express";
import { askAI } from "../services/ai.service";
import { getUserContext } from "../services/userContext.service";

interface AuthRequest extends Request {
  user?: {
    userId: string;
  };
}

export const askQuestion = async (
  req: AuthRequest,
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

   
    const userContext = await getUserContext(req.user!.userId);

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
