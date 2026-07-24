import Habit from "../models/Habit";
import Reflection from "../models/Reflection";
import Assessment from "../models/Assessment";

import { WEIGHTS } from "../config/assessmentWeights";

class AssessmentService {

  // ----------------------------
  // Focus Score
  // ----------------------------

  calculateFocus(habit: any): number {

    const study =
      Math.min(habit.studyTime / habit.studyTarget, 1);

    const meditation =
      Math.min(habit.meditationTime / habit.meditationTarget, 1);

    const reading =
      Math.min(habit.readingTime / habit.readingTarget, 1);

    const sleep =
      Math.min(habit.sleepHours / habit.sleepTarget, 1);

    const exercise =
      Math.min(habit.exerciseTime / habit.exerciseTarget, 1);

    const extraScreen =
      Math.max(
        0,
        habit.screenTime - habit.screenTimeLimit
      );

    const screenPenalty =
      Math.min(
        (extraScreen / habit.screenTimeLimit) *
        WEIGHTS.focus.maxScreenPenalty,
        WEIGHTS.focus.maxScreenPenalty
      );

    return Math.max(
      0,
      Math.round(

        study * WEIGHTS.focus.study +

        meditation * WEIGHTS.focus.meditation +

        reading * WEIGHTS.focus.reading +

        sleep * WEIGHTS.focus.sleep +

        exercise * WEIGHTS.focus.exercise -

        screenPenalty

      )
    );

  }

  // ----------------------------
  // Discipline Score
  // ----------------------------

  calculateDiscipline(habit: any): number {

    const study =
      Math.min(habit.studyTime / habit.studyTarget, 1);

    const meditation =
      Math.min(habit.meditationTime / habit.meditationTarget, 1);

    const reading =
      Math.min(habit.readingTime / habit.readingTarget, 1);

    const sleep =
      Math.min(habit.sleepHours / habit.sleepTarget, 1);

    const exercise =
      Math.min(habit.exerciseTime / habit.exerciseTarget, 1);

    const extraScreen =
      Math.max(
        0,
        habit.screenTime - habit.screenTimeLimit
      );

    const screenPenalty =
      Math.min(
        (extraScreen / habit.screenTimeLimit) *
        WEIGHTS.discipline.maxScreenPenalty,
        WEIGHTS.discipline.maxScreenPenalty
      );

    return Math.max(
      0,
      Math.round(

        study * WEIGHTS.discipline.study +

        meditation * WEIGHTS.discipline.meditation +

        sleep * WEIGHTS.discipline.sleep +

        exercise * WEIGHTS.discipline.exercise +

        reading * WEIGHTS.discipline.reading -

        screenPenalty

      )
    );

  }

  // ----------------------------
  // Consistency
  // ----------------------------

  async calculateConsistency(userId: string) {

    const habits =
      await Habit.find({ userId })
        .sort({ habitDate: -1 })
        .limit(30);

    let completed = 0;
    let total = 0;

    habits.forEach((habit) => {

      if (habit.studyTime >= habit.studyTarget)
        completed++;
      total++;

      if (habit.meditationTime >= habit.meditationTarget)
        completed++;
      total++;

      if (habit.readingTime >= habit.readingTarget)
        completed++;
      total++;

      if (habit.exerciseTime >= habit.exerciseTarget)
        completed++;
      total++;

      if (habit.sleepHours >= habit.sleepTarget)
        completed++;
      total++;

    });

    return Math.round(
      (completed / total) * 100
    );

  }

  // ----------------------------
  // Guna Analysis
  // ----------------------------

  calculateGunas(habit: any) {

    const meditation =
      Math.min(habit.meditationTime / habit.meditationTarget, 1);

    const reading =
      Math.min(habit.readingTime / habit.readingTarget, 1);

    const sleep =
      Math.min(habit.sleepHours / habit.sleepTarget, 1);

    const exercise =
      Math.min(habit.exerciseTime / habit.exerciseTarget, 1);

    const sattva = Math.round(

      meditation * 40 +

      reading * 25 +

      sleep * 20 +

      exercise * 15

    );

    let rajas = 0;

    if (habit.screenTime > habit.screenTimeLimit)
      rajas += 40;

    if (habit.studyTime > habit.studyTarget)
      rajas += 20;

    if (habit.sleepHours < habit.sleepTarget)
      rajas += 20;

    if (habit.exerciseTime < habit.exerciseTarget)
      rajas += 20;

    rajas = Math.min(100, rajas);

    let tamas = 0;

    if (habit.studyTime < habit.studyTarget * 0.5)
      tamas += 30;

    if (habit.meditationTime < habit.meditationTarget * 0.5)
      tamas += 25;

    if (habit.exerciseTime < habit.exerciseTarget * 0.5)
      tamas += 20;

    if (habit.sleepHours > habit.sleepTarget * 1.25)
      tamas += 25;

    tamas = Math.min(100, tamas);

    return {
      sattva,
      rajas,
      tamas
    };

  }

  // ----------------------------
  // Problems
  // ----------------------------

  detectProblems(
    habit: any,
    reflection: any,
    focusScore: number
  ) {

    return {

      lowFocus:
        focusScore < 40,

      excessScrolling:
        habit.screenTime >
        habit.screenTimeLimit,

      poorSleep:
        habit.sleepHours < 6 ||
        habit.sleepHours > 9,

      procrastination:
        habit.studyTime <
        habit.studyTarget * 0.5,

      angerTrend:
        reflection.anger >= 7

    };

  }

  // ----------------------------
  // Generate Assessment
  // ----------------------------

  async generateAssessment(userId: string) {

    const habit =
      await Habit.findOne({ userId })
        .sort({ habitDate: -1 });

    const reflection =
      await Reflection.findOne({ userId })
        .sort({ reflectionDate: -1 });

    if (!habit || !reflection)
      throw new Error("Habit or Reflection not found.");

    const focusScore =
      this.calculateFocus(habit);

    const disciplineScore =
      this.calculateDiscipline(habit);

    const consistencyScore =
      await this.calculateConsistency(userId);

    const gunas =
      this.calculateGunas(habit);

    const problems =
      this.detectProblems(
        habit,
        reflection,
        focusScore
      );

    return await Assessment.findOneAndUpdate(

      { userId },

      {

        userId,

        assessmentDate: new Date(),

        focusScore,

        disciplineScore,

        consistencyScore,

        ...gunas,

        ...problems

      },

      {

        upsert: true,

        new: true

      }

    );

  }

}

export default new AssessmentService();