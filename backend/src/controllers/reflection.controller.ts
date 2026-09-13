import { Request, Response } from "express";
import Reflection from "../models/Reflection";
import AssessmentService from "../services/assessment.service";
interface AuthRequest extends Request {
  user?: {
    userId: string;
  };
}

export const addReflection = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const {
      completedDailyGoal,
      followedRoutine,
      learnedSomethingNew,
      mood,
      notes,
    } = req.body;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    const reflection = await Reflection.findOneAndUpdate(
      {
        userId: req.user?.userId,
        reflectionDate: {
          $gte: today,
          $lt: tomorrow,
        },
      },
      {
        userId: req.user?.userId,

        completedDailyGoal,
        followedRoutine,
        learnedSomethingNew,
        mood,
        notes,
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      }
    );

    // ============================
    // Update Assessment
    // ============================
    try {
      await AssessmentService.generateAssessment(
        req.user!.userId
      );
    } catch (error) {
      console.error(
        "Assessment generation skipped:",
        error
      );
    }

    res.status(200).json({
      success: true,
      message: "Today's reflection saved successfully.",
      reflection,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};



export const updateReflection = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const {
      completedDailyGoal,
      followedRoutine,
      learnedSomethingNew,
      mood,
      notes,
    } = req.body;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    const reflection = await Reflection.findOne({
      userId: req.user?.userId,
      reflectionDate: {
        $gte: today,
        $lt: tomorrow,
      },
    });

    if (!reflection) {
      res.status(404).json({
        success: false,
        message: "Today's reflection not found. Please create it first.",
      });
      return;
    }

    // Update only provided fields
    if (completedDailyGoal !== undefined)
      reflection.completedDailyGoal = completedDailyGoal;

    if (followedRoutine !== undefined)
      reflection.followedRoutine = followedRoutine;

    if (learnedSomethingNew !== undefined)
      reflection.learnedSomethingNew = learnedSomethingNew;

    if (mood !== undefined)
      reflection.mood = mood;

    if (notes !== undefined)
      reflection.notes = notes;

    await reflection.save();

    // Regenerate assessment
    try {
      await AssessmentService.generateAssessment(
        req.user!.userId
      );
    } catch (error) {
      console.error(
        "Assessment generation skipped:",
        error
      );
    }

    res.status(200).json({
      success: true,
      message: "Today's reflection updated successfully.",
      reflection,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// ==========================================
// GET TODAY'S REFLECTION
// ==========================================
export const getTodayReflection = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    const reflection = await Reflection.findOne({
      userId: req.user?.userId,
      reflectionDate: {
        $gte: today,
        $lt: tomorrow,
      },
    });

    if (!reflection) {
      res.status(404).json({
        success: false,
        message: "Today's reflection not found.",
      });
      return;
    }

    res.status(200).json({
      success: true,
      reflection,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// ==========================================
// GET REFLECTION HISTORY
// ==========================================
export const getReflectionHistory = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const reflections = await Reflection.find({
      userId: req.user?.userId,
    }).sort({
      reflectionDate: -1,
    });

    res.status(200).json({
      success: true,
      totalReflections: reflections.length,
      reflections,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};