import { Request, Response } from "express";
import Habit from "../models/Habit";

interface AuthRequest extends Request {
  user?: {
    userId: string;
  };
}

// =====================================
// CREATE OR UPDATE TODAY'S HABIT
// =====================================
export const addHabit = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const {
      studyTime,
      reelsTime,
      readingTime,
      exerciseTime,
      meditationTime,
      sleepHours,
    } = req.body;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    const habit = await Habit.findOneAndUpdate(
      {
        userId: req.user?.userId,
        date: {
          $gte: today,
          $lt: tomorrow,
        },
      },
      {
        userId: req.user?.userId,
        studyTime,
        reelsTime,
        readingTime,
        exerciseTime,
        meditationTime,
        sleepHours,
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      }
    );

    res.status(200).json({
      success: true,
      message: "Today's habit saved successfully.",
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
      date: {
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
      date: -1,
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