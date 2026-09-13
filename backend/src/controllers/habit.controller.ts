import { Request, Response } from "express";
import Habit from "../models/Habit";
import AssessmentService from "../services/assessment.service";
interface AuthRequest extends Request {
  user?: {
    userId: string;
  };
}

export const createHabit = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const {
      studyTime,
      screenTime,
      readingTime,
      exerciseTime,
      meditationTime,
      sleepHours,
      studyTarget,
      screenTimeLimit,
      readingTarget,
      exerciseTarget,
      meditationTarget,
      sleepTarget,
    } = req.body;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    // Check if today's habit already exists
    const existingHabit = await Habit.findOne({
      userId: req.user?.userId,
      habitDate: {
        $gte: today,
        $lt: tomorrow,
      },
    });

    if (existingHabit) {
      res.status(400).json({
        success: false,
        message: "Today's habit already exists.",
      });
      return;
    }

    const habit = await Habit.create({
      userId: req.user?.userId,

      studyTime,
      screenTime,
      readingTime,
      exerciseTime,
      meditationTime,
      sleepHours,

      studyTarget,
      screenTimeLimit,
      readingTarget,
      exerciseTarget,
      meditationTarget,
      sleepTarget,
    });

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
      message: "Today's habit updated successfully.",
      habit,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
// update habit
export const updateHabit = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const {
      studyTime,
      screenTime,
      readingTime,
      exerciseTime,
      meditationTime,
      sleepHours,

      studyTarget,
      screenTimeLimit,
      readingTarget,
      exerciseTarget,
      meditationTarget,
      sleepTarget,
    } = req.body;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    const habit = await Habit.findOne({
      userId: req.user?.userId,
      habitDate: {
        $gte: today,
        $lt: tomorrow,
      },
    });

    if (!habit) {
      res.status(404).json({
        success: false,
        message: "Today's habit not found. Please create it first.",
      });
      return;
    }

    // Update only the fields provided
    if (studyTime !== undefined)
      habit.studyTime = studyTime;

    if (screenTime !== undefined)
      habit.screenTime = screenTime;

    if (readingTime !== undefined)
      habit.readingTime = readingTime;

    if (exerciseTime !== undefined)
      habit.exerciseTime = exerciseTime;

    if (meditationTime !== undefined)
      habit.meditationTime = meditationTime;

    if (sleepHours !== undefined)
      habit.sleepHours = sleepHours;

    if (studyTarget !== undefined)
      habit.studyTarget = studyTarget;

    if (screenTimeLimit !== undefined)
      habit.screenTimeLimit = screenTimeLimit;

    if (readingTarget !== undefined)
      habit.readingTarget = readingTarget;

    if (exerciseTarget !== undefined)
      habit.exerciseTarget = exerciseTarget;

    if (meditationTarget !== undefined)
      habit.meditationTarget = meditationTarget;

    if (sleepTarget !== undefined)
      habit.sleepTarget = sleepTarget;

    await habit.save();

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

    res.status(201).json({
      success: true,
      message: "Today's habit created successfully.",
      habit,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// =====================================
// GET TODAY'S HABIT
// =====================================

export const getTodayHabit = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    const habit = await Habit.findOne({
      userId: req.user?.userId,
      habitDate: {
        $gte: today,
        $lt: tomorrow,
      },
    });

    if (!habit) {
      res.status(404).json({
        success: false,
        message: "No habit found for today.",
      });
      return;
    }

    res.status(200).json({
      success: true,
      habit,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// =====================================
// GET HABIT HISTORY
// =====================================
export const getHabitHistory = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const habits = await Habit.find({
      userId: req.user?.userId,
    }).sort({
      habitDate: -1,
    });

    res.status(200).json({
      success: true,
      totalHabits: habits.length,
      habits,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};