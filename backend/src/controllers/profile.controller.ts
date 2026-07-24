import { Request, Response } from "express";
import Profile from "../models/UserProfile";

interface AuthRequest extends Request {
  user?: {
    userId: string;
  };
}

// =========================
// GET PROFILE
// =========================
export const getProfile = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const profile = await Profile.findOne({
      userId: req.user?.userId,
    });

    if (!profile) {
      res.status(404).json({
        success: false,
        message: "Profile not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      profile,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

export const createProfile = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const {
      age,
      workType,
      goals,
      currentChallenges,
      preferredPractices,
      experienceLevel,
      sleepTarget,
    } = req.body;

    // Check if profile already exists
    const existingProfile = await Profile.findOne({
      userId: req.user?.userId,
    });

    if (existingProfile) {
      res.status(400).json({
        success: false,
        message: "Profile already exists",
      });
      return;
    }

    const profile = await Profile.create({
      userId: req.user?.userId,
      age,
      workType,
      goals: goals || [],
      currentChallenges: currentChallenges || [],
      preferredPractices: preferredPractices || [],
      experienceLevel: experienceLevel || "Beginner",
      sleepTarget: sleepTarget || 8,
    });

    res.status(201).json({
      success: true,
      message: "Profile created successfully",
      profile,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// =========================
// UPDATE PROFILE
// =========================
export const updateProfile = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const {
      age,
      workType,
      goals,
      currentChallenges,
      preferredPractices,
      experienceLevel,
      sleepTarget,
    } = req.body;

    const profile = await Profile.findOne({
      userId: req.user?.userId,
    });

    if (!profile) {
      res.status(404).json({
        success: false,
        message: "Profile not found",
      });
      return;
    }

    if (age !== undefined) profile.age = age;

    if (workType !== undefined)
      profile.workType = workType;

    if (goals !== undefined)
      profile.goals = goals;

    if (currentChallenges !== undefined)
      profile.currentChallenges = currentChallenges;

    if (preferredPractices !== undefined)
      profile.preferredPractices = preferredPractices;

    if (experienceLevel !== undefined)
      profile.experienceLevel = experienceLevel;

    if (sleepTarget !== undefined)
      profile.sleepTarget = sleepTarget;

    await profile.save();

    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      profile,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};