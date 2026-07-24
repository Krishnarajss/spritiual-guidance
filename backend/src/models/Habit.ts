import mongoose, { Document, Schema } from "mongoose";

export interface IHabit extends Document {
  userId: mongoose.Types.ObjectId;

  // Actual Values
  studyTime: number;          // hours
  screenTime: number;         // hours
  exerciseTime: number;       // minutes
  readingTime: number;        // minutes
  meditationTime: number;     // minutes
  sleepHours: number;         // hours

  // Daily Targets
  studyTarget: number;        // hours
  screenTimeLimit: number;    // hours
  exerciseTarget: number;     // minutes
  readingTarget: number;      // minutes
  meditationTarget: number;   // minutes
  sleepTarget: number;        // hours

  habitDate: Date;
}

const HabitSchema = new Schema<IHabit>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // ---------- Actual Values ----------

    studyTime: {
      type: Number,
      default: 0,
    },

    screenTime: {
      type: Number,
      default: 0,
    },

    exerciseTime: {
      type: Number,
      default: 0,
    },

    readingTime: {
      type: Number,
      default: 0,
    },

    meditationTime: {
      type: Number,
      default: 0,
    },

    sleepHours: {
      type: Number,
      default: 0,
    },

    // ---------- Daily Targets ----------

    studyTarget: {
      type: Number,
      required: true,
    },

    screenTimeLimit: {
      type: Number,
      required: true,
    },

    exerciseTarget: {
      type: Number,
      required: true,
    },

    readingTarget: {
      type: Number,
      required: true,
    },

    meditationTarget: {
      type: Number,
      required: true,
    },

    sleepTarget: {
      type: Number,
      required: true,
    },

    habitDate: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IHabit>("Habit", HabitSchema);