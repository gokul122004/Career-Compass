import { Response } from 'express';

export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export const sendResponse = <T>(
  res: Response,
  statusCode: number,
  success: boolean,
  message: string,
  data?: T,
  error?: string,
  pagination?: ApiResponse['pagination']
) => {
  const response: ApiResponse<T> = {
    success,
    message,
    data,
    error,
    pagination
  };
  
  return res.status(statusCode).json(response);
};

export const sendSuccess = <T>(
  res: Response,
  data?: T,
  message: string = 'Operation successful',
  pagination?: ApiResponse['pagination']
) => {
  return sendResponse(res, 200, true, message, data, undefined, pagination);
};

export const sendCreated = <T>(
  res: Response,
  data?: T,
  message: string = 'Resource created successfully'
) => {
  return sendResponse(res, 201, true, message, data);
};

export const sendBadRequest = (
  res: Response,
  message: string = 'Bad request',
  error?: string
) => {
  return sendResponse(res, 400, false, message, undefined, error);
};

export const sendUnauthorized = (
  res: Response,
  message: string = 'Unauthorized access'
) => {
  return sendResponse(res, 401, false, message);
};

export const sendForbidden = (
  res: Response,
  message: string = 'Forbidden access'
) => {
  return sendResponse(res, 403, false, message);
};

export const sendNotFound = (
  res: Response,
  message: string = 'Resource not found'
) => {
  return sendResponse(res, 404, false, message);
};

export const sendConflict = (
  res: Response,
  message: string = 'Resource already exists'
) => {
  return sendResponse(res, 409, false, message);
};

export const sendInternalError = (
  res: Response,
  message: string = 'Internal server error',
  error?: string
) => {
  return sendResponse(res, 500, false, message, undefined, error);
};

export default {
  sendResponse,
  sendSuccess,
  sendCreated,
  sendBadRequest,
  sendUnauthorized,
  sendForbidden,
  sendNotFound,
  sendConflict,
  sendInternalError
};