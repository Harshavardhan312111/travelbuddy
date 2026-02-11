import { ApiResponse } from '../types';

const API_BASE_URL = 'http://localhost:5001/api';

const apiRequest = async <T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> => {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'API request failed');
    }

    const data = await response.json();
    return { data };
  } catch (error) {
    return { error: error instanceof Error ? error.message : 'Unknown error occurred' };
  }
};

export const authApi = {
  register: async (userData: { name: string; email: string; password: string }) => {
    return apiRequest<{ token: string; user: import('../types').User }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  },

  login: async (credentials: { email: string; password: string }) => {
    return apiRequest<{ token: string; user: import('../types').User }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  },
};

export const tripApi = {
  getTrips: async () => {
    return apiRequest<import('../types').Trip[]>('/trips');
  },

  getTripById: async (id: string) => {
    return apiRequest<import('../types').Trip>(`/trips/${id}`);
  },

  createTrip: async (tripData: Omit<import('../types').Trip, 'id' | 'attendees' | 'status'>) => {
    return apiRequest<import('../types').Trip>('/trips', {
      method: 'POST',
      body: JSON.stringify(tripData),
    });
  },

  updateTrip: async (id: string, data: Partial<import('../types').Trip>) => {
    return apiRequest<import('../types').Trip>(`/trips/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  deleteTrip: async (id: string) => {
    return apiRequest<void>(`/trips/${id}`, {
      method: 'DELETE',
    });
  },
};

export const messageApi = {
  sendMessage: async (messageData: { receiverId: string; text: string }) => {
    return apiRequest<import('../types').Message>('/messages/send', {
      method: 'POST',
      body: JSON.stringify(messageData),
    });
  },

  getMessagesBetweenUsers: async (userId: string) => {
    return apiRequest<import('../types').Message[]>(`/messages/conversation/${userId}`);
  },

  getUserConversations: async () => {
    return apiRequest<{ 
      _id: string;
      lastMessage: string;
      lastMessageTime: string;
      unreadCount: number;
      user: {
        id: string;
        name: string;
        profilePic?: string;
      }
    }[]>('/messages/conversations');
  },

  markAsRead: async (messageId: string) => {
    return apiRequest<import('../types').Message>(`/messages/read/${messageId}`, {
      method: 'PUT',
    });
  },

  getUnreadCount: async () => {
    return apiRequest<{ count: number }>('/messages/unread-count');
  },
};

export const userApi = {
  getUserProfile: async (userId: string) => {
    return apiRequest<import('../types').User>(`/users/${userId}`);
  },

  updateUserProfile: async (userData: Partial<import('../types').User>) => {
    return apiRequest<import('../types').User>('/users/profile', {
      method: 'PUT',
      body: JSON.stringify(userData),
    });
  },

  getUserTrips: async (userId: string) => {
    return apiRequest<import('../types').Trip[]>(`/users/${userId}/trips`);
  },

  getUserNotifications: async () => {
    return apiRequest<import('../types').Notification[]>('/users/notifications');
  },

  markNotificationAsRead: async (notificationId: string) => {
    return apiRequest<import('../types').Notification>(`/users/notifications/${notificationId}/read`, {
      method: 'PUT',
    });
  },

  getAllUsers: async (page: number = 1, limit: number = 10, search?: string) => {
    const params = new URLSearchParams({ page: page.toString(), limit: limit.toString() });
    if (search) params.append('search', search);
    return apiRequest<{
      users: import('../types').User[];
      totalPages: number;
      currentPage: number;
      total: number;
    }>(`/users/admin/users?${params.toString()}`);
  },

  updateUserRole: async (userId: string, role: string) => {
    return apiRequest<import('../types').User>(`/users/admin/users/${userId}/role`, {
      method: 'PUT',
      body: JSON.stringify({ role }),
    });
  },

  verifyUser: async (userId: string, verified: boolean) => {
    return apiRequest<import('../types').User>(`/users/admin/users/${userId}/verify`, {
      method: 'PUT',
      body: JSON.stringify({ verified }),
    });
  },
};

export const analyticsApi = {
  getSystemAnalytics: async () => {
    return apiRequest<Record<string, any>>('/analytics/system');
  },

  getUserActivityAnalytics: async (days: number = 30) => {
    return apiRequest<{ _id: string; count: number }[]>(`/analytics/user-activity?days=${days}`);
  },

  getTripAnalytics: async () => {
    return apiRequest<{
      tripsByDestination: { _id: string; count: number }[];
      tripsByStatus: { _id: string; count: number }[];
      tripsByStyle: { _id: string; count: number }[];
    }>('/analytics/trips');
  },

  getMessageAnalytics: async (days: number = 30) => {
    return apiRequest<{ _id: string; count: number }[]>(`/analytics/messages?days=${days}`);
  },

  generateDailyReport: async () => {
    return apiRequest<{ message: string; analytics: any }>('/analytics/daily', {
      method: 'POST',
    });
  },
};

export const adminApi = {
  getDashboard: async () => {
    return apiRequest<{
      stats: {
        totalUsers: number;
        totalTrips: number;
        totalMessages: number;
        totalNotifications: number;
      };
      recentUsers: import('../types').User[];
      recentTrips: import('../types').Trip[];
      recentMessages: import('../types').Message[];
    }>('/admin/dashboard');
  },

  getAllUsers: async (page: number = 1, limit: number = 10, search?: string, role?: string, verified?: boolean) => {
    const params = new URLSearchParams({ page: page.toString(), limit: limit.toString() });
    if (search) params.append('search', search);
    if (role) params.append('role', role);
    if (verified !== undefined) params.append('verified', verified.toString());
    return apiRequest<{
      users: import('../types').User[];
      totalPages: number;
      currentPage: number;
      total: number;
    }>(`/admin/users?${params.toString()}`);
  },

  getAllTrips: async (page: number = 1, limit: number = 10, search?: string, status?: string) => {
    const params = new URLSearchParams({ page: page.toString(), limit: limit.toString() });
    if (search) params.append('search', search);
    if (status) params.append('status', status);
    return apiRequest<{
      trips: import('../types').Trip[];
      totalPages: number;
      currentPage: number;
      total: number;
    }>(`/admin/trips?${params.toString()}`);
  },

  getAllMessages: async (page: number = 1, limit: number = 10, search?: string) => {
    const params = new URLSearchParams({ page: page.toString(), limit: limit.toString() });
    if (search) params.append('search', search);
    return apiRequest<{
      messages: import('../types').Message[];
      totalPages: number;
      currentPage: number;
      total: number;
    }>(`/admin/messages?${params.toString()}`);
  },

  deleteUser: async (userId: string) => {
    return apiRequest<void>(`/admin/users/${userId}`, {
      method: 'DELETE',
    });
  },

  deleteTrip: async (tripId: string) => {
    return apiRequest<void>(`/admin/trips/${tripId}`, {
      method: 'DELETE',
    });
  },

  deleteMessage: async (messageId: string) => {
    return apiRequest<void>(`/admin/messages/${messageId}`, {
      method: 'DELETE',
    });
  },
};
