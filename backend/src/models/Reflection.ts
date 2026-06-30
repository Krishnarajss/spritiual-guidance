import mongoose, { Document, Schema } from "mongoose";

export interface IReflection extends Document {
  userId: mongoose.Types.ObjectId;

  // Rating Questions (1-10)
  focus: number;
  stress: number;
  anger: number;
  procrastination: number;
  gratitude: number;
  energy: number;

  // Yes / No Questions
  completedDailyGoal: boolean;
  helpedSomeone: boolean;
  followedRoutine: boolean;
  practicedMeditation: boolean;
  learnedSomethingNew: boolean;

  // Overall Mood
  mood: "Happy" | "Neutral" | "Sad";

  // Journal
  notes?: string;

  reflectionDate: Date;
}

const ReflectionSchema = new Schema<IReflection>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Rating Questions
    focus: {
      type: Number,
      required: true,
      min: 1,
      max: 10,
    },

    stress: {
      type: Number,
      required: true,
      min: 1,
      max: 10,
    },

    anger: {
      type: Number,
      required: true,
      min: 1,
      max: 10,
    },

    procrastination: {
      type: Number,
      required: true,
      min: 1,
      max: 10,
    },

    gratitude: {
      type: Number,
      required: true,
      min: 1,
      max: 10,
    },

    energy: {
      type: Number,
      required: true,
      min: 1,
      max: 10,
    },

    // Boolean Questions
    completedDailyGoal: {
      type: Boolean,
      default: false,
    },

    helpedSomeone: {
      type: Boolean,
      default: false,
    },

    followedRoutine: {
      type: Boolean,
      default: false,
    },

    practicedMeditation: {
      type: Boolean,
      default: false,
    },

    learnedSomethingNew: {
      type: Boolean,
      default: false,
    },

    mood: {
      type: String,
      enum: ["Happy", "Neutral", "Sad"],
      required: true,
    },

    notes: {
      type: String,
      default: "",
      maxlength: 1000,
    },

    reflectionDate: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IReflection>(
  "Reflection",
  ReflectionSchema
);