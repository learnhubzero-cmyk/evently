
import { Project, EventType, Expense, Vendor, Task, TimelineEvent, FunctionItem } from './types';
import { CORE_CATEGORIES } from './constants';

const getRelativeDate = (baseDateStr: string, daysOffset: number): string => {
  const date = new Date(baseDateStr);
  date.setDate(date.getDate() + daysOffset);
  return date.toISOString().split('T')[0];
};

// Allocation weights for "Predictive Budgeting"
// Format: Category ID -> Percentage of total budget
const WEIGHTS: Record<EventType, Record<string, number>> = {
  'Wedding': { 'cat-1': 0.35, 'cat-2': 0.25, 'cat-3': 0.10, 'cat-5': 0.10, 'cat-8': 0.10, 'cat-4': 0.05, 'cat-10': 0.05 },
  'Corporate': { 'cat-1': 0.20, 'cat-2': 0.30, 'cat-4': 0.25, 'cat-3': 0.15, 'cat-7': 0.10 },
  'Birthday': { 'cat-2': 0.40, 'cat-3': 0.20, 'cat-4': 0.20, 'cat-9': 0.10, 'cat-10': 0.10 },
  'Party': { 'cat-2': 0.50, 'cat-3': 0.20, 'cat-4': 0.20, 'cat-10': 0.10 },
  'Conference': { 'cat-1': 0.30, 'cat-2': 0.20, 'cat-4': 0.30, 'cat-6': 0.10, 'cat-7': 0.10 },
  'Engagement': { 'cat-1': 0.30, 'cat-2': 0.30, 'cat-3': 0.15, 'cat-5': 0.15, 'cat-10': 0.10 },
  'Baby Shower': { 'cat-2': 0.30, 'cat-3': 0.30, 'cat-9': 0.20, 'cat-4': 0.10, 'cat-10': 0.10 },
  'Custom': { 'cat-10': 1.0 }
};

export const getTemplateForEvent = (type: EventType, eventDate: string, budgetGoal: number): Partial<Project> => {
  const baseTemplate: Partial<Project> = {
    expenses: [],
    vendors: [],
    tasks: [],
    timeline: [],
    perPlateCost: type === 'Wedding' ? 50 : type === 'Corporate' ? 35 : 20,
    functions: [{ id: 'fn-main', name: 'Main Event', isEnabled: true, date: eventDate }]
  };

  const weights = WEIGHTS[type] || WEIGHTS['Custom'];
  
  // Predictive Budget Allocation Logic
  const predictiveExpenses: Expense[] = Object.entries(weights).map(([catId, weight], idx) => {
    const categoryName = CORE_CATEGORIES.find(c => c.id === catId)?.name || 'Misc';
    return {
      id: `exp-auto-${idx}`,
      name: `Estimated ${categoryName}`,
      categoryId: catId,
      estimatedCost: Math.round(budgetGoal * weight),
      actualCost: 0,
      assignedSide: 'Shared',
      status: 'Pending'
    };
  });

  switch (type) {
    case 'Wedding':
      return {
        ...baseTemplate,
        expenses: predictiveExpenses,
        tasks: [
          { id: 'w-t1', title: 'Book Venue & Dates', isCompleted: false, dueDate: getRelativeDate(eventDate, -180) },
          { id: 'w-t2', title: 'Hire Primary Photographer', isCompleted: false, dueDate: getRelativeDate(eventDate, -120) },
          { id: 'w-t3', title: 'Finalize Guest List', isCompleted: false, dueDate: getRelativeDate(eventDate, -90) },
          { id: 'w-t4', title: 'Send Save-the-Dates', isCompleted: false, dueDate: getRelativeDate(eventDate, -90) },
          { id: 'w-t5', title: 'Wedding Dress Fitting', isCompleted: false, dueDate: getRelativeDate(eventDate, -45) },
        ],
        timeline: [
          { id: 'w-m1', time: '10:00', title: 'Getting Ready', description: 'Hair and Makeup starts for the bridal party' },
          { id: 'w-m2', time: '16:00', title: 'Ceremony Starts', description: 'Main ritual / Vows' },
          { id: 'w-m3', time: '19:00', title: 'Reception & Dinner', description: 'Grand entrance and banquet' },
        ]
      };

    case 'Corporate':
      return {
        ...baseTemplate,
        expenses: predictiveExpenses,
        tasks: [
          { id: 'c-t1', title: 'Define Event Objectives', isCompleted: false, dueDate: getRelativeDate(eventDate, -60) },
          { id: 'c-t2', title: 'Confirm Keynote Speakers', isCompleted: false, dueDate: getRelativeDate(eventDate, -45) },
          { id: 'c-t3', title: 'Finalize Stage Branding', isCompleted: false, dueDate: getRelativeDate(eventDate, -20) },
          { id: 'c-t4', title: 'AV Tech Run-through', isCompleted: false, dueDate: getRelativeDate(eventDate, -1) },
        ],
        timeline: [
          { id: 'c-m1', time: '09:00', title: 'Registration & Coffee', description: 'Welcoming delegates' },
          { id: 'c-m2', time: '10:00', title: 'Keynote Speech', description: 'Opening plenary session' },
          { id: 'c-m3', time: '13:00', title: 'Networking Lunch', description: 'Breakout area' },
        ]
      };

    default:
      return {
        ...baseTemplate,
        expenses: predictiveExpenses
      };
  }
};
