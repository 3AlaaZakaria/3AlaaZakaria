import { useCallback, useEffect, useState } from 'react';
import { Expense, listExpenses } from '@/db/expenses';

export function useExpenses() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    const rows = await listExpenses();
    setExpenses(rows);
    setLoading(false);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { expenses, loading, refresh };
}
