import { colors } from '@/theme';

export type Category = {
  id: string;
  label: string;
  icon: string;
  color: string;
};

export const CATEGORIES: Category[] = [
  { id: 'food', label: 'Food & Dining', icon: '🍽️', color: colors.brand.redwood },
  { id: 'transport', label: 'Transport', icon: '🚌', color: colors.accent.navy },
  { id: 'groceries', label: 'Groceries', icon: '🛒', color: colors.accent.sage },
  { id: 'utilities', label: 'Utilities', icon: '💡', color: colors.accent.teal },
  { id: 'entertainment', label: 'Entertainment', icon: '🎬', color: colors.accent.plum },
  { id: 'health', label: 'Health', icon: '⚕️', color: colors.semantic.info },
  { id: 'shopping', label: 'Shopping', icon: '🛍️', color: colors.accent.sand },
  { id: 'other', label: 'Other', icon: '🗂️', color: colors.neutral.inkMuted },
];

const byId = new Map(CATEGORIES.map((c) => [c.id, c]));

export function getCategory(id: string): Category {
  return byId.get(id) ?? CATEGORIES[CATEGORIES.length - 1];
}
