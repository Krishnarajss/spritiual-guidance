import mongoose, { Document, Schema } from "mongoose";

export interface IReflection extends Document {
  userId: mongoose.Types.ObjectId;


  // Yes / No Questions
  completedDailyGoal: boolean;
 
  followedRoutine: boolean;
 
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

    // Boolean Questions
    completedDailyGoal: {
      type: Boolean,
      default: false,
    },


    followedRoutine: {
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