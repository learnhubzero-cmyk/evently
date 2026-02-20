
export type EventType = 
  | 'Wedding' 
  | 'Corporate' 
  | 'Birthday' 
  | 'Party' 
  | 'Conference' 
  | 'Engagement' 
  | 'Baby Shower' 
  | 'Custom';

export type AssignmentSide = 'Bride' | 'Groom' | 'Shared' | 'N/A';

export interface FunctionItem {
  id: string;
  name: string;
  isEnabled: boolean;
  date?: string;
}

export interface Expense {
  id: string;
  categoryId: string;
  functionId?: string; // Links to a specific function
  name: string;
  estimatedCost: number;
  actualCost: number;
  assignedSide: AssignmentSide;
  status: 'Pending' | 'Paid' | 'Partial';
}

export interface Category {
  id: string;
  name: string;
  icon?: string;
}

export interface Vendor {
  id: string;
  name: string;
  category: string;
  contact: string;
  functionId?: string;
  totalCost: number;
  paidAmount: number;
  notes: string;
}

export interface Guest {
  id: string;
  name: string;
  side: 'Bride' | 'Groom' | 'VIP' | 'Other';
  rsvpStatus: 'Pending' | 'Confirmed' | 'Declined';
  functions: string[]; // IDs of functions attending
}

export interface Task {
  id: string;
  functionId?: string;
  categoryId?: string;
  title: string;
  isCompleted: boolean;
  dueDate?: string;
}

export interface TimelineEvent {
  id: string;
  functionId?: string;
  time: string;
  title: string;
  description: string;
}

export interface Project {
  id: string;
  userId: string;
  name: string;
  type: EventType;
  city: string;
  date: string;
  guestCount: number;
  budgetGoal: number;
  currencyCode: string;
  perPlateCost: number;
  isSideSplitEnabled: boolean;
  isManualCateringOverride: boolean; // Added for sync control
  functions: FunctionItem[];
  expenses: Expense[];
  vendors: Vendor[];
  guests: Guest[];
  tasks: Task[];
  timeline: TimelineEvent[];
  updatedAt: number;
}

export interface User {
  email: string;
  name: string;
}
