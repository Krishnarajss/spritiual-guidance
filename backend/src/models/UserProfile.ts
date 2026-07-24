import mongoose, { Document, Schema } from "mongoose";

export interface IProfile extends Document {
  userId: mongoose.Types.ObjectId;

  age: number;

  workType:
    | "Student"
    | "Working Professional"
    | "Business"
    | "Other";

  goals: string[];

  currentChallenges: string[];

  preferredPractices: string[];

  experienceLevel:
    | "Beginner"
    | "Intermediate"
    | "Advanced";

  sleepTarget: number;
}

const ProfileSchema = new Schema<IProfile>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    age: {
      type: Number,
      
      min: 10,
      max: 100,
    },

    workType: {
      type: String,
      enum: [
        "Student",
        "Working Professional",
        "Business",
        "Other",
      ],
      
    },

    goals: {
      type: [String],
      default: [],
    },

    currentChallenges: {
      type: [String],
      default: [],
    },

    preferredPractices: {
      type: [String],
      default: [],
    },

    experienceLevel: {
      type: String,
      enum: [
        "Beginner",
        "Intermediate",
        "Advanced",
      ],
      default: "Beginner",
    },

    sleepTarget: {
      type: Number,
      default: 8,
      min: 5,
      max: 10,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IProfile>(
  "Profile",
  ProfileSchema
);
