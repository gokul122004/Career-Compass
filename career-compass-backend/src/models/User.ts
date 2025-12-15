import mongoose, { Schema, Document } from 'mongoose';

// Extend the Document interface to include timestamps
export interface IUser extends Document {
  email: string;
  password: string;
  name: string;
  userType: 'jobSeeker' | 'jobCreator';
  profile?: {
    title?: string;
    location?: string;
    phone?: string;
    avatar?: string;
    bio?: string;
  };
  settings?: {
    notifications: boolean;
    theme: 'light' | 'dark';
    emailNotifications: boolean;
  };
  // These will be added by Mongoose when timestamps: true
  createdAt?: Date;
  updatedAt?: Date;
  comparePassword(candidatePassword: string): Promise<boolean>;
}

const UserSchema = new Schema<IUser>(
  {
    email: { 
      type: String, 
      required: true, 
      unique: true, 
      lowercase: true,
      trim: true 
    },
    password: { 
      type: String, 
      required: true,
      minlength: 6 
    },
    name: { 
      type: String, 
      required: true,
      trim: true 
    },
    userType: { 
      type: String, 
      enum: ['jobSeeker', 'jobCreator'], 
      required: true 
    },
    profile: {
      title: { type: String, default: '' },
      location: { type: String, default: '' },
      phone: { type: String, default: '' },
      avatar: { type: String, default: '' },
      bio: { type: String, default: '' }
    },
    settings: {
      notifications: { type: Boolean, default: true },
      theme: { type: String, enum: ['light', 'dark'], default: 'light' },
      emailNotifications: { type: Boolean, default: true }
    }
  },
  { 
    timestamps: true
  }
);

// Compare password method
UserSchema.methods.comparePassword = async function(candidatePassword: string): Promise<boolean> {
  const bcrypt = require('bcryptjs');
  return bcrypt.compare(candidatePassword, this.password);
};

// Create a type that includes the virtual getters for timestamps
export type IUserWithTimestamps = IUser & {
  createdAt: Date;
  updatedAt: Date;
};

export const User = mongoose.model<IUser>('User', UserSchema);