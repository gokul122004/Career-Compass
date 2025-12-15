import { JobApplication, IJobApplication } from '../models/JobApplication';
import { JobPost, IJobPost } from '../models/JobPost';
import { CreateJobApplicationRequest, UpdateJobApplicationRequest } from '../types';
import { AppError } from '../utils/errorHandler';

export class JobService {
  // Job Applications
  async getJobApplications(userId: string, filters: any = {}) {
    const query: any = { userId };
    
    if (filters.status) {
      query.status = filters.status;
    }
    
    if (filters.search) {
      query.$or = [
        { company: { $regex: filters.search, $options: 'i' } },
        { position: { $regex: filters.search, $options: 'i' } }
      ];
    }

    const applications = await JobApplication.find(query)
      .sort({ createdAt: -1 })
      .lean();

    return applications;
  }

  async getJobApplicationById(userId: string, applicationId: string) {
    const application = await JobApplication.findOne({
      _id: applicationId,
      userId
    });
    
    if (!application) {
      throw new AppError('Job application not found', 404);
    }

    return application;
  }

  async createJobApplication(userId: string, data: CreateJobApplicationRequest) {
    const application = new JobApplication({
      userId,
      ...data
    });

    await application.save();
    return application;
  }

  async updateJobApplication(userId: string, applicationId: string, data: UpdateJobApplicationRequest) {
    const application = await JobApplication.findOneAndUpdate(
      { _id: applicationId, userId },
      { ...data, updatedAt: new Date() },
      { new: true, runValidators: true }
    );

    if (!application) {
      throw new AppError('Job application not found', 404);
    }

    return application;
  }

  async deleteJobApplication(userId: string, applicationId: string) {
    const application = await JobApplication.findOneAndDelete({
      _id: applicationId,
      userId
    });

    if (!application) {
      throw new AppError('Job application not found', 404);
    }

    return application;
  }

  // Job Posts
  async getJobPosts(userId: string, filters: any = {}) {
    const query: any = { userId };
    
    if (filters.status) {
      query.status = filters.status;
    }

    const posts = await JobPost.find(query)
      .sort({ createdAt: -1 })
      .lean();

    return posts;
  }

  async getJobPostById(userId: string, postId: string) {
    const post = await JobPost.findOne({
      _id: postId,
      userId
    });
    
    if (!post) {
      throw new AppError('Job post not found', 404);
    }

    return post;
  }

  async createJobPost(userId: string, data: any) {
    const post = new JobPost({
      userId,
      applicantsCount: 0,
      shortlistedCount: 0,
      hiredCount: 0,
      views: 0,
      ...data
    });

    await post.save();
    return post;
  }

  async updateJobPost(userId: string, postId: string, data: any) {
    const post = await JobPost.findOneAndUpdate(
      { _id: postId, userId },
      { ...data, updatedAt: new Date() },
      { new: true, runValidators: true }
    );

    if (!post) {
      throw new AppError('Job post not found', 404);
    }

    return post;
  }

  async deleteJobPost(userId: string, postId: string) {
    const post = await JobPost.findOneAndDelete({
      _id: postId,
      userId
    });

    if (!post) {
      throw new AppError('Job post not found', 404);
    }

    return post;
  }

  // Analytics
  async getJobStats(userId: string, userType: string) {
    if (userType === 'jobSeeker') {
      const applications = await JobApplication.aggregate([
        { $match: { userId: userId } },
        {
          $group: {
            _id: '$status',
            count: { $sum: 1 }
          }
        }
      ]);

      const stats: any = {
        total: 0,
        byStatus: {
          saved: 0,
          applied: 0,
          interview: 0,
          offer: 0,
          rejected: 0
        }
      };

      applications.forEach((item: any) => {
        stats.total += item.count;
        stats.byStatus[item._id] = item.count;
      });

      stats.successRate = stats.total > 0 
        ? Math.round((stats.byStatus.offer / stats.total) * 100)
        : 0;

      return stats;
    } else {
      const posts = await JobPost.aggregate([
        { $match: { userId: userId } },
        {
          $group: {
            _id: '$status',
            count: { $sum: 1 },
            totalApplicants: { $sum: '$applicantsCount' },
            totalHired: { $sum: '$hiredCount' }
          }
        }
      ]);

      const stats: any = {
        totalPosts: 0,
        activePosts: 0,
        totalApplicants: 0,
        totalHired: 0,
        byStatus: {
          draft: 0,
          published: 0,
          closed: 0
        }
      };

      posts.forEach((item: any) => {
        stats.totalPosts += item.count;
        stats.totalApplicants += item.totalApplicants;
        stats.totalHired += item.totalHired;
        stats.byStatus[item._id] = item.count;
        
        if (item._id === 'published') {
          stats.activePosts = item.count;
        }
      });

      return stats;
    }
  }
}