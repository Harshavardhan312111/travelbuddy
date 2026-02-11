
export enum UserRole {
  TRAVELER = 'traveler',
  ADMIN = 'admin'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  profilePic?: string;
  bio?: string;
  interests: string[];
  budget: number;
  travelStyle: string[];
  trustScore: number;
  verified: boolean;
}

export interface ItineraryItem {
  day: number;
  location: string;
  activities: string;
}

export interface BudgetBreakdown {
  transport: number;
  accommodation: number;
  food: number;
  activities: number;
  misc: number;
}

export interface Trip {
  id: string;
  creatorId: string;
  destination: string;
  startDate: string;
  endDate: string;
  budget: number;
  budgetBreakdown?: BudgetBreakdown;
  itinerary?: ItineraryItem[];
  description: string;
  style: string[];
  attendees: string[];
  status: 'active' | 'completed' | 'cancelled';
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  text: string;
  timestamp: string;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'trip_update' | 'message' | 'match' | 'system';
  title: string;
  message: string;
  read: boolean;
  relatedId?: string;
  timestamp: string;
}

// API Response type
export interface ApiResponse<T> {
  data?: T;
  error?: string;
}
