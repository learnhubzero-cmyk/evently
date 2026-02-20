
import React from 'react';
import { Category, EventType } from './types';

export const CORE_CATEGORIES: Category[] = [
  { id: 'cat-1', name: 'Venue' },
  { id: 'cat-2', name: 'Food & Catering' },
  { id: 'cat-3', name: 'Decoration & Setup' },
  { id: 'cat-4', name: 'Entertainment' },
  { id: 'cat-5', name: 'Photography / Media' },
  { id: 'cat-6', name: 'Invitations / Communication' },
  { id: 'cat-7', name: 'Logistics / Transport' },
  { id: 'cat-8', name: 'Staff / Services' },
  { id: 'cat-9', name: 'Gifts / Giveaways' },
  { id: 'cat-10', name: 'Miscellaneous / Buffer' },
];

export const EVENT_TYPES: EventType[] = [
  'Wedding', 'Corporate', 'Birthday', 'Party', 'Conference', 'Engagement', 'Baby Shower', 'Custom'
];

export const ICONS = {
  Wedding: "💍",
  Corporate: "🏢",
  Birthday: "🎂",
  Party: "🎉",
  Conference: "💼",
  Engagement: "💑",
  'Baby Shower': "👶",
  Custom: "✨"
};

export const SUPPORTED_CURRENCIES = [
  { code: 'INR', symbol: '₹', label: 'Indian Rupee (INR)', locale: 'en-IN' },
  { code: 'USD', symbol: '$', label: 'US Dollar (USD)', locale: 'en-US' },
  { code: 'EUR', symbol: '€', label: 'Euro (EUR)', locale: 'de-DE' },
  { code: 'GBP', symbol: '£', label: 'British Pound (GBP)', locale: 'en-GB' },
  { code: 'AED', symbol: 'د.إ', label: 'UAE Dirham (AED)', locale: 'ar-AE' },
  { code: 'CAD', symbol: 'CA$', label: 'Canadian Dollar (CAD)', locale: 'en-CA' },
  { code: 'AUD', symbol: 'A$', label: 'Australian Dollar (AUD)', locale: 'en-AU' },
];

export const formatCurrency = (amount: number, currencyCode: string = 'USD') => {
  const currency = SUPPORTED_CURRENCIES.find(c => c.code === currencyCode) || SUPPORTED_CURRENCIES[1];
  return new Intl.NumberFormat(currency.locale, {
    style: 'currency',
    currency: currency.code,
    maximumFractionDigits: 0,
  }).format(amount);
};
