import { Request, Response } from "express";
import UserProfile from "../models/UserProfile";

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
    const profile = await UserProfile.findOne({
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
      gender,
      occupation,
      goals,
      currentChallenges,
      preferredPractices,
      bio,
    } = req.body;

    const profile = await UserProfile.findOne({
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
    if (gender !== undefined) profile.gender = gender;
    if (occupation !== undefined) profile.occupation = occupation;
    if (goals !== undefined) profile.goals = goals;
    if (currentChallenges !== undefined)
      profile.currentChallenges = currentChallenges;
    if (preferredPractices !== undefined)
      profile.preferredPractices = preferredPractices;
    if (bio !== undefined) profile.bio = bio;

    // Mark profile as completed
    profile.profileCompleted = true;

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