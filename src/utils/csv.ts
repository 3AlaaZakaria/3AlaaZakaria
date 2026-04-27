import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { Platform } from 'react-native';
import { Expense } from '@/db/expenses';
import { getCategory } from '@/db/categories';

function escapeCell(value: unknown): string {
  if (value == null) return '';
  const str = String(value);
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function expensesToCsv(expenses: Expense[]): string {
  const header = ['date', 'amount', 'category', 'category_label', 'note'];
  const rows = expenses.map((e) => [
    e.spent_at,
    e.amount.toFixed(2),
    e.category,
    getCategory(e.category).label,
    e.note ?? '',
  ]);
  return [header, ...rows].map((row) => row.map(escapeCell).join(',')).join('\n');
}

export async function exportExpensesCsv(expenses: Expense[]): Promise<{
  ok: boolean;
  reason?: string;
  path?: string;
}> {
  if (!expenses.length) {
    return { ok: false, reason: 'Nothing to export yet.' };
  }
  const csv = expensesToCsv(expenses);
  const filename = `expenses-${new Date().toISOString().slice(0, 10)}.csv`;

  if (Platform.OS === 'web') {
    // Trigger a download via a Blob URL on web.
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    return { ok: true };
  }

  const cacheDir = FileSystem.cacheDirectory;
  if (!cacheDir) {
    return { ok: false, reason: 'No writable cache directory available.' };
  }
  const path = `${cacheDir}${filename}`;
  await FileSystem.writeAsStringAsync(path, csv, {
    encoding: FileSystem.EncodingType.UTF8,
  });

  const canShare = await Sharing.isAvailableAsync();
  if (!canShare) {
    return { ok: true, path, reason: `Saved to ${path} (sharing unavailable).` };
  }
  await Sharing.shareAsync(path, {
    mimeType: 'text/csv',
    dialogTitle: 'Export expenses',
    UTI: 'public.comma-separated-values-text',
  });
  return { ok: true, path };
}
