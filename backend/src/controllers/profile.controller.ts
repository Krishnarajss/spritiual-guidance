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

    const userId = req.user?.userId;

    if (!userId) {
      res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
      return;
    }

    const profile = await Profile.findOneAndUpdate(
      { userId },

      {
        $set: {
          age,
          workType,
          goals: goals || [],
          currentChallenges: currentChallenges || [],
          preferredPractices: preferredPractices || [],
          experienceLevel: experienceLevel || "Beginner",
          sleepTarget:
            sleepTarget !== undefined
              ? sleepTarget
              : 8,
        },
      },

      {
        new: true,
        upsert: true,
        runValidators: true,
      }
    );

    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      profile,
    });
  } catch (error) {
    console.error("Update Profile Error:", error);

    res.status(400).json({
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Failed to update profile",
    });
  }
};