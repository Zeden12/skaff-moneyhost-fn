import axios, { AxiosInstance } from 'axios'

export interface User {
  id: string
  _id?: string
  email: string
  name?: string
  role?: string
  firstName?: string
  lastName?: string
  phone?: string
  balance?: number
}

export interface AuthPayload {
  user: User
  token: string
}

export interface ApiResponse<T> {
  success: boolean
  data: T
  message: string
}

const API_URL = import.meta.env.VITE_API_URL as string

// Cache for user data - now token-specific to prevent cross-user data leakage
let userCache: {
  data: User | null;
  timestamp: number;
  promise: Promise<User> | null;
  token: string | null; // Track which token this cache belongs to
} = {
  data: null,
  timestamp: 0,
  promise: null,
  token: null,
};

const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes in milliseconds

export const api: AxiosInstance = axios.create({
  baseURL: API_URL,
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Add response interceptor to handle token expiration
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && 
        (error.response?.data?.code === 'TOKEN_EXPIRED' || 
         error.response?.data?.error === 'Session expired')) {
      // Token has expired, clear it and redirect to login
      localStorage.removeItem('token')
      // Dispatch a custom event to notify AuthContext
      window.dispatchEvent(new CustomEvent('session-expired'))
    }
    return Promise.reject(error)
  }
)

/**
 * POST /api/auth/register
 */
export async function signUp(data: {
  firstName: string
  lastName: string
  email: string
  phone: string
  password: string
}): Promise<AuthPayload> {
  const res = await api.post<ApiResponse<AuthPayload>>(
    '/api/auth/register',
    data
  )
  return res.data.data
}

/**
 * POST /api/auth/login - Unified login for users and companies
 */
export async function logIn(data: {
  email: string
  password: string
  userType?: 'user' | 'company'
}): Promise<AuthPayload> {
  // Clear any existing cache before login
  clearUserCache();
  
  const res = await api.post<ApiResponse<AuthPayload>>('/api/auth/login', data)
  
  // Store token in localStorage on successful login
  if (res.data.data.token) {
    localStorage.setItem('token', res.data.data.token)
  }
  
  return res.data.data
}

/**
 * POST /api/auth/login/company - Company-specific login (legacy)
 */
export async function logInCompany(data: {
  email: string
  password: string
}): Promise<AuthPayload> {
  // Clear any existing cache before login
  clearUserCache();
  
  const res = await api.post<ApiResponse<AuthPayload>>('/api/auth/login', { ...data, userType: 'company' })
  
  // Store token in localStorage on successful login
  if (res.data.data.token) {
    localStorage.setItem('token', res.data.data.token)
  }
  
  return res.data.data
}

/**
 * GET /api/auth/me
 */
export async function getCurrentUser(): Promise<User> {
  const now = Date.now();
  const currentToken = localStorage.getItem('token');
  
  // If no token, clear cache and throw error
  if (!currentToken) {
    clearUserCache();
    throw new Error('No authentication token found');
  }
  
  // Check if cache belongs to current token and is still valid
  const isCacheValid = userCache.data && 
                      userCache.token === currentToken && 
                      (now - userCache.timestamp) < CACHE_DURATION;
  
  if (isCacheValid && userCache.data) {
    return userCache.data;
  }
  
  // If cache is for different token, clear it
  if (userCache.token && userCache.token !== currentToken) {
    clearUserCache();
  }
  
  // If there's already a request in flight for the same token, return that promise
  if (userCache.promise && userCache.token === currentToken) {
    return userCache.promise;
  }
  
  // Create new request with cache-busting timestamp
  userCache.promise = api.get<ApiResponse<User>>(`/api/auth/me?_t=${now}`)
    .then((res) => {
      userCache.data = res.data.data;
      userCache.timestamp = now;
      userCache.token = currentToken;
      userCache.promise = null;
      return res.data.data;
    })
    .catch((error) => {
      userCache.promise = null;
      // Clear cache on error
      clearUserCache();
      throw error;
    });
  
  return userCache.promise;
}

/**
 * Clear user cache - call this on logout or when user data changes
 */
export const clearUserCache = () => {
  userCache.data = null;
  userCache.timestamp = 0;
  userCache.promise = null;
  userCache.token = null;
};

/**
 * GET /api/auth/verify-email/:token
 */
export async function verifyEmail(token: string): Promise<{ message: string }> {
  const res = await api.get<ApiResponse<{ message: string }>>(`/api/auth/verify-email/${token}`)
  return res.data;
}

/**
 * POST /api/auth/forgot-password
 */
export async function forgotPassword(email: string): Promise<{ message: string }> {
  const res = await api.post<ApiResponse<{ message: string }>>('/api/auth/forgot-password', { email })
  return res.data;
}

/**
 * GET /api/auth/reset-password/:token - Validate reset token
 */
export async function validateResetToken(token: string): Promise<{ message: string }> {
  const res = await api.get<ApiResponse<{ message: string }>>(`/api/auth/reset-password/${token}`)
  return res.data;
}

/**
 * POST /api/auth/reset-password/:token - Reset password with token
 */
export async function resetPassword(token: string, password: string, confirmPassword: string): Promise<{ message: string }> {
  const res = await api.post<ApiResponse<{ message: string }>>(`/api/auth/reset-password/${token}`, { password, confirmPassword })
  return res.data;
}

/**
 * Logout function - clears token from localStorage
 */
export function logout(): void {
  localStorage.removeItem('token')
  clearUserCache(); // Clear user cache on logout
}