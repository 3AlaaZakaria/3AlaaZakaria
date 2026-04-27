import { getDb } from './client';

export type Budget = {
  category: string;
  monthly_limit: number;
  updated_at: string;
};

export async function listBudgets(): Promise<Budget[]> {
  const db = await getDb();
  return db.getAllAsync<Budget>(`SELECT * FROM budgets`);
}

export async function setBudget(
  category: string,
  monthlyLimit: number,
): Promise<void> {
  const db = await getDb();
  if (monthlyLimit <= 0) {
    await db.runAsync(`DELETE FROM budgets WHERE category = ?`, [category]);
    return;
  }
  await db.runAsync(
    `INSERT INTO budgets (category, monthly_limit, updated_at)
     VALUES (?, ?, datetime('now'))
     ON CONFLICT(category) DO UPDATE SET
       monthly_limit = excluded.monthly_limit,
       updated_at = excluded.updated_at`,
    [category, monthlyLimit],
  );
}

export async function deleteBudget(category: string): Promise<void> {
  const db = await getDb();
  await db.runAsync(`DELETE FROM budgets WHERE category = ?`, [category]);
}
