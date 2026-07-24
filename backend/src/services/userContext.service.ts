import UserProfile from "../models/UserProfile";
import Habit from "../models/Habit";
import Reflection from "../models/Reflection";
import Assessment from "../models/Assessment";

export const getUserContext = async (userId: string) => {

    const profile = await UserProfile.findOne({
        userId
    }).lean();

    const habit = await Habit.findOne({
        userId
    })
        .sort({ habitDate: -1 })
        .lean();

    const reflection = await Reflection.findOne({
        userId
    })
        .sort({ reflectionDate: -1 })
        .lean();

    const assessment = await Assessment.findOne({
        userId
    })
        .sort({ assessmentDate: -1 })
        .lean();

    return {

        // ----------------------------
        // Profile
        // ----------------------------

        workType: profile?.workType,

        age: profile?.age,

        goals: profile?.goals,

        currentChallenges: profile?.currentChallenges,

        preferredPractices: profile?.preferredPractices,

        // ----------------------------
        // Today's Habits
        // ----------------------------

        studyTime: habit?.studyTime,

        screenTime: habit?.screenTime,

        exerciseTime: habit?.exerciseTime,

        readingTime: habit?.readingTime,

        meditationTime: habit?.meditationTime,

        sleepHours: habit?.sleepHours,

        // ----------------------------
        // User Targets
        // ----------------------------

        studyTarget: habit?.studyTarget,

        screenTimeLimit: habit?.screenTimeLimit,

        exerciseTarget: habit?.exerciseTarget,

        readingTarget: habit?.readingTarget,

        meditationTarget: habit?.meditationTarget,

        sleepTarget: habit?.sleepTarget,

        // ----------------------------
        // Reflection
        // ----------------------------

        completedDailyGoal: reflection?.completedDailyGoal,

        followedRoutine: reflection?.followedRoutine,

        learnedSomethingNew: reflection?.learnedSomethingNew,

        mood: reflection?.mood,

        notes: reflection?.notes,

        // ----------------------------
        // Assessment
        // ----------------------------

        focusScore: assessment?.focusScore,

        disciplineScore: assessment?.disciplineScore,

        consistencyScore: assessment?.consistencyScore,

        sattva: assessment?.sattva,

        rajas: assessment?.rajas,

        tamas: assessment?.tamas,

        lowFocus: assessment?.lowFocus,

        excessScrolling: assessment?.excessScrolling,

        poorSleep: assessment?.poorSleep,

        procrastination: assessment?.procrastination,

        angerTrend: assessment?.angerTrend

    };
};