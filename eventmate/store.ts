
import { Event, User, Booking, Notification, Review, UserRole } from './types';

// Initial Mock Data
export const INITIAL_EVENTS: Event[] = [
  {
    id: '1',
    title: 'Tech Talk: Future of AI',
    description: 'Explore the latest breakthroughs in Artificial Intelligence and Machine Learning.',
    date: '2024-07-20T10:00:00',
    venue: 'Innovation Hub, Silicon Valley',
    category: 'Technology',
    price: 25.00,
    capacity: 100,
    imageUrl: 'https://picsum.photos/seed/tech/800/400',
    createdBy: 'admin-1',
    visibility: 'Public'
  },
  {
    id: '2',
    title: 'Summer Music Festival',
    description: 'A three-day celebration of music, art, and community.',
    date: '2024-08-15T16:00:00',
    venue: 'Greenfield Park',
    category: 'Music',
    price: 45.00,
    capacity: 500,
    imageUrl: 'https://picsum.photos/seed/music/800/400',
    createdBy: 'admin-1',
    visibility: 'Public'
  },
  {
    id: '3',
    title: 'Gourmet Cooking Workshop',
    description: 'Learn to cook Michelin-star dishes with Chef Antoine.',
    date: '2024-09-05T18:00:00',
    venue: 'Culinary Institute',
    category: 'Food',
    price: 75.00,
    capacity: 20,
    imageUrl: 'https://picsum.photos/seed/food/800/400',
    createdBy: 'admin-1',
    visibility: 'Public'
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    userId: 'user-1',
    userName: 'Sarah Miller',
    eventId: '1',
    rating: 5,
    comment: 'Absolutely transformative session. The insights on LLMs were incredible.',
    approved: true,
    date: '2024-01-15'
  }
];

export const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: 'not-1',
    userId: 'user-1',
    eventId: '1',
    message: 'Reminder: Tech Talk starts in 2 days!',
    sentTime: new Date().toISOString(),
    isRead: false
  }
];
