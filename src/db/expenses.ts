import { getDb } from './client';

export type Expense = {
  id: number;
  amount: number;
  category: string;
  note: string | null;
  spent_at: string; // ISO date 'YYYY-MM-DD'
  created_at: string;
};

export type NewExpense = {
  amount: number;
  category: string;
  note?: string | null;
  spent_at: string;
};

export async function listExpenses(limit = 200): Promise<Expense[]> {
  const db = await getDb();
  return db.getAllAsync<Expense>(
    `SELECT * FROM expenses ORDER BY spent_at DESC, id DESC LIMIT ?`,
    [limit],
  );
}

export async function getExpense(id: number): Promise<Expense | null> {
  const db = await getDb();
  const row = await db.getFirstAsync<Expense>(
    `SELECT * FROM expenses WHERE id = ?`,
    [id],
  );
  return row ?? null;
}

export async function addExpense(input: NewExpense): Promise<number> {
  const db = await getDb();
  const result = await db.runAsync(
    `INSERT INTO expenses (amount, category, note, spent_at) VALUES (?, ?, ?, ?)`,
    [input.amount, input.category, input.note ?? null, input.spent_at],
  );
  return result.lastInsertRowId ?? 0;
}

export async function updateExpense(
  id: number,
  input: NewExpense,
): Promise<void> {
  const db = await getDb();
  await db.runAsync(
    `UPDATE expenses SET amount = ?, category = ?, note = ?, spent_at = ? WHERE id = ?`,
    [input.amount, input.category, input.note ?? null, input.spent_at, id],
  );
}

export async function deleteExpense(id: number): Promise<void> {
  const db = await getDb();
  await db.runAsync(`DELETE FROM expenses WHERE id = ?`, [id]);
}

export type CategoryTotal = { category: string; total: number; count: number };

export async function totalsByCategory(
  fromIso: string,
  toIso: string,
): Promise<CategoryTotal[]> {
  const db = await getDb();
  return db.getAllAsync<CategoryTotal>(
    `SELECT category, SUM(amount) AS total, COUNT(*) AS count
     FROM expenses
     WHERE spent_at >= ? AND spent_at <= ?
     GROUP BY category
     ORDER BY total DESC`,
    [fromIso, toIso],
  );
}

export type DayTotal = { day: string; total: number };

export async function totalsByDay(
  fromIso: string,
  toIso: string,
): Promise<DayTotal[]> {
  const db = await getDb();
  return db.getAllAsync<DayTotal>(
    `SELECT spent_at AS day, SUM(amount) AS total
     FROM expenses
     WHERE spent_at >= ? AND spent_at <= ?
     GROUP BY spent_at
     ORDER BY spent_at ASC`,
    [fromIso, toIso],
  );
}

export async function rangeTotal(
  fromIso: string,
  toIso: string,
): Promise<{ total: number; count: number }> {
  const db = await getDb();
  const row = await db.getFirstAsync<{ total: number | null; count: number }>(
    `SELECT COALESCE(SUM(amount), 0) AS total, COUNT(*) AS count
     FROM expenses
     WHERE spent_at >= ? AND spent_at <= ?`,
    [fromIso, toIso],
  );
  return { total: row?.total ?? 0, count: row?.count ?? 0 };
}
