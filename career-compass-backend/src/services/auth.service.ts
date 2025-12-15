import { User, IUser } from '../models/User';
import { hashPassword, generateToken } from '../utils/auth';
import { LoginRequest, RegisterRequest, UserResponse } from '../types';
import { AppError } from '../utils/errorHandler';

export class AuthService {
  async register(userData: RegisterRequest): Promise<{ user: UserResponse; token: string }> {
    // Check if user already exists
    const existingUser = await User.findOne({ 
      email: userData.email, 
      userType: userData.userType 
    });
    
    if (existingUser) {
      throw new AppError('User already exists', 409);
    }

    // Hash password manually
    const hashedPassword = await hashPassword(userData.password);
    
    // Create new user
    const user = new User({
      ...userData,
      password: hashedPassword
    });
    
    await user.save();

    // Generate token
    const token = generateToken(user);

    // Convert to plain object and create UserResponse
    const userResponse: UserResponse = {
      _id: user._id.toString(),
      email: user.email,
      name: user.name,
      userType: user.userType,
      profile: user.profile || {},
      settings: user.settings || {
        notifications: true,
        theme: 'light',
        emailNotifications: true
      },
      createdAt: user.createdAt,
      updatedAt: user.updatedAt
    };

    return { 
      user: userResponse, 
      token 
    };
  }

  async login(loginData: LoginRequest): Promise<{ user: UserResponse; token: string }> {
    const { email, password, userType } = loginData;

    // Check if user exists
    const user = await User.findOne({ email, userType }).select('+password');
    if (!user) {
      throw new AppError('Invalid credentials', 401);
    }

    // Check password
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      throw new AppError('Invalid credentials', 401);
    }

    // Generate token
    const token = generateToken(user);

    // Create UserResponse
    const userResponse: UserResponse = {
      _id: user._id.toString(),
      email: user.email,
      name: user.name,
      userType: user.userType,
      profile: user.profile || {},
      settings: user.settings || {
        notifications: true,
        theme: 'light',
        emailNotifications: true
      },
      createdAt: user.createdAt,
      updatedAt: user.updatedAt
    };

    return { 
      user: userResponse, 
      token 
    };
  }

  async getCurrentUser(userId: string): Promise<UserResponse | null> {
    const user = await User.findById(userId);
    if (!user) {
      throw new AppError('User not found', 404);
    }
    
    const userResponse: UserResponse = {
      _id: user._id.toString(),
      email: user.email,
      name: user.name,
      userType: user.userType,
      profile: user.profile || {},
      settings: user.settings || {
        notifications: true,
        theme: 'light',
        emailNotifications: true
      },
      createdAt: user.createdAt,
      updatedAt: user.updatedAt
    };
    
    return userResponse;
  }

  async updateProfile(userId: string, profileData: any): Promise<UserResponse | null> {
    const user = await User.findByIdAndUpdate(
      userId,
      { 
        $set: { 
          'profile': profileData,
          updatedAt: new Date()
        } 
      },
      { new: true, runValidators: true }
    );

    if (!user) {
      throw new AppError('User not found', 404);
    }

    const userResponse: UserResponse = {
      _id: user._id.toString(),
      email: user.email,
      name: user.name,
      userType: user.userType,
      profile: user.profile || {},
      settings: user.settings || {
        notifications: true,
        theme: 'light',
        emailNotifications: true
      },
      createdAt: user.createdAt,
      updatedAt: user.updatedAt
    };
    
    return userResponse;
  }

  // Demo login method
  async demoLogin(userType: 'jobSeeker' | 'jobCreator'): Promise<{ user: UserResponse; token: string }> {
    const demoCredentials = {
      jobSeeker: {
        email: 'jobseeker@example.com',
        password: 'demo123',
        name: 'Demo Job Seeker'
      },
      jobCreator: {
        email: 'recruiter@example.com',
        password: 'demo123',
        name: 'Demo Recruiter'
      }
    };

    const credentials = demoCredentials[userType];
    
    // Check if demo user exists
    let user = await User.findOne({ 
      email: credentials.email, 
      userType 
    }).select('+password');

    if (!user) {
      // Create demo user
      user = new User({
        email: credentials.email,
        password: credentials.password,
        name: credentials.name,
        userType,
        profile: {
          title: userType === 'jobSeeker' ? 'Software Developer' : 'HR Manager',
          location: userType === 'jobSeeker' ? 'San Francisco, CA' : 'New York, NY',
          bio: userType === 'jobSeeker' 
            ? 'Passionate full-stack developer with 5+ years of experience'
            : 'Talent acquisition specialist with expertise in tech hiring'
        },
        settings: {
          notifications: true,
          theme: 'light',
          emailNotifications: true
        }
      });
      await user.save();
    }

    // Check password
    const isPasswordValid = await user.comparePassword(credentials.password);
    if (!isPasswordValid) {
      throw new AppError('Invalid credentials', 401);
    }

    const token = generateToken(user);
    
    const userResponse: UserResponse = {
      _id: user._id.toString(),
      email: user.email,
      name: user.name,
      userType: user.userType,
      profile: user.profile || {},
      settings: user.settings || {
        notifications: true,
        theme: 'light',
        emailNotifications: true
      },
      createdAt: user.createdAt,
      updatedAt: user.updatedAt
    };

    return { 
      user: userResponse, 
      token 
    };
  }
}