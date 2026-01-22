
export enum UserRole {
  ADMIN = 'ADMIN',
  USER = 'USER'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  venue: string;
  category: string;
  price: number;
  capacity: number;
  imageUrl: string;
  createdBy: string;
  visibility: 'Public' | 'Private';
}

export interface Booking {
  id: string;
  userId: string;
  eventId: string;
  seatNumbers: string[];
  totalAmount: number;
  paymentStatus: 'Pending' | 'Paid' | 'Failed';
  qrCodeUrl: string;
  bookingDate: string;
}

export interface Notification {
  id: string;
  userId: string;
  eventId?: string;
  message: string;
  sentTime: string;
  isRead: boolean;
}

export interface Review {
  id: string;
  userId: string;
  eventId: string;
  rating: number;
  comment: string;
  approved: boolean;
  date: string;
  userName: string;
}
