import mongoose, { Document, Schema } from "mongoose";

export interface IProfile extends Document {
  userId: mongoose.Types.ObjectId;

  age: number;
  gender: "Male" | "Female" | "Other";
  occupation: string;

  goals: string[];

  currentChallenges: string[];

  preferredPractices: string[];

  bio?: string;

  profileCompleted: boolean;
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

    gender: {
      type: String,
      enum: ["Male", "Female", "Other"],
      
    },

    occupation: {
      type: String,
      
      trim: true,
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

    bio: {
      type: String,
      default: "",
      maxlength: 500,
    },

    profileCompleted: {
      type: Boolean,
      default: false,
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