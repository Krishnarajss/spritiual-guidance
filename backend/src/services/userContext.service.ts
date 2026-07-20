import UserProfile from "../models/UserProfile";
import Habit from "../models/Habit";
import Reflection from "../models/Reflection";
import { calculateFocusScore } from "./focusScore.service";

export const getUserContext = async (userId: string) => {

    const profile = await UserProfile.findOne({
        userId
    }).lean();

    const habit = await Habit.findOne({
        userId
    })
        .sort({ date: -1 })
        .lean();

    const reflection = await Reflection.findOne({
        userId
    })
        .sort({ date: -1 })
        .lean();

    const focusScore = calculateFocusScore(
        habit,
        reflection
    );

    return {

        occupation: profile?.occupation,

        age: profile?.age,

        goals: profile?.goals,

        currentChallenges: profile?.currentChallenges,

        preferredPractices: profile?.preferredPractices,

        studyHours: habit?.studyHours,

        reelsHours: habit?.reelsHours,

        exerciseMinutes: habit?.exerciseMinutes,

        readingMinutes: habit?.readingMinutes,

        sleepHours: habit?.sleepHours,

        meditationMinutes: habit?.meditationMinutes,

        focusRating: reflection?.focusRating,

        angerLevel: reflection?.angerLevel,

        procrastinated: reflection?.procrastinated,

        grateful: reflection?.grateful,

        reflection: reflection?.journal,

        focusScore

    };

};