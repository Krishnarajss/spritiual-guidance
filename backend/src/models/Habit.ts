import mongoose, { Document, Schema } from "mongoose";

export interface IHabit extends Document {
  userId: mongoose.Types.ObjectId;

  studyTime: number;
  reelsTime: number;
  exerciseTime: number;
  readingTime: number;
  meditationTime: number;
  sleepHours: number;

  Habitdate: Date;
}

const HabitSchema = new Schema<IHabit>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    studyTime: {
      type: Number,
      default: 0,
    },

    reelsTime: {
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

    Habitdate: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IHabit>(
  "Habit",
  HabitSchema
);