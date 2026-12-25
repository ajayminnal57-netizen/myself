import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    // Account Information
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      minlength: 3,
      maxlength: 30,
    },

    fullName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80,
    },

    stageName: {
      type: String,
      trim: true,
      default: "",
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
      select: false,
    },

    // Personal Profile
    profilePicture: {
      type: String,
      default: "",
    },

    coverPicture: {
      type: String,
      default: "",
    },

    bio: {
      type: String,
      maxlength: 300,
      default: "Hi, I am using myself.",
    },

    headline: {
      type: String,
      maxlength: 100,
      default: "",
    },

    location: {
      type: String,
      default: "",
    },

    dateOfBirth: {
      type: Date,
      default: null,
      select: false,
    },

    // Professional Information
    profession: {
      type: String,
      default: "",
    },

    organization: {
      type: String,
      default: "",
    },

    education: [
      {
        institution: { type: String, trim: true },
        degree: { type: String, trim: true },
        fieldOfStudy: { type: String, trim: true },
        startYear: Number,
        endYear: Number,
      },
    ],

    skills: [
      {
        type: String,
        trim: true,
      },
    ],

    interests: [
      {
        type: String,
        trim: true,
      },
    ],

    // Social Links
    socialLinks: {
      instagram: { type: String, default: "" },
      linkedin: { type: String, default: "" },
      github: { type: String, default: "" },
      twitter: { type: String, default: "" },
      youtube: { type: String, default: "" },
      portfolio: { type: String, default: "" },
    },

    // Account Settings
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },

    isVerified: {
      type: Boolean,
      default: false,
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    profileVisibility: {
      type: String,
      enum: ["public", "private"],
      default: "public",
    },
  },
  {
    timestamps: true,
  },
);

const User = mongoose.model("User", userSchema);

export default User;
