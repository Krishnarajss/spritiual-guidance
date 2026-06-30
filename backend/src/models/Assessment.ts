import mongoose, { Document, Schema } from "mongoose";

export interface IAssessment extends Document {
  userId: mongoose.Types.ObjectId;

  // Scores
  focusScore: number;
  disciplineScore: number;
  happinessScore: number;
  consistencyScore: number;

  // Guna Analysis
  sattva: number;
  rajas: number;
  tamas: number;

  // Character Assessment
  humility: number;
  selfControl: number;
  compassion: number;
  truthfulness: number;
  gratitude: number;

  // Problem Detection
  lowFocus: boolean;
  excessScrolling: boolean;
  poorSleep: boolean;
  angerTrend: boolean;
  procrastination: boolean;

  assessmentDate: Date;
}

const AssessmentSchema = new Schema<IAssessment>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      
    },

    // Scores
    focusScore: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    disciplineScore: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    happinessScore: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    consistencyScore: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    // Gunas
    sattva: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    rajas: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    tamas: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    // Character
    humility: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    selfControl: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    compassion: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    truthfulness: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    gratitude: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    // Problems
    lowFocus: {
      type: Boolean,
      default: false,
    },

    excessScrolling: {
      type: Boolean,
      default: false,
    },

    poorSleep: {
      type: Boolean,
      default: false,
    },

    angerTrend: {
      type: Boolean,
      default: false,
    },

    procrastination: {
      type: Boolean,
      default: false,
    },

    assessmentDate: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IAssessment>(
  "Assessment",
  AssessmentSchema
);