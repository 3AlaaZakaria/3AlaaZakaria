import { useCallback, useEffect, useMemo, useState } from 'react';
import { Budget, listBudgets } from '@/db/budgets';
import { CategoryTotal, totalsByCategory } from '@/db/expenses';
import { endOfMonth, startOfMonth, toIsoDate } from '@/utils/dates';

export type BudgetStatus = {
  category: string;
  limit: number;
  spent: number;
  remaining: number;
  pct: number;
  state: 'safe' | 'warning' | 'over';
};

function statusFor(spent: number, limit: number): BudgetStatus['state'] {
  if (limit <= 0) return 'safe';
  const pct = spent / limit;
  if (pct >= 1) return 'over';
  if (pct >= 0.8) return 'warning';
  return 'safe';
}

export function useBudgets() {
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [totals, setTotals] = useState<CategoryTotal[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    const now = new Date();
    const from = toIsoDate(startOfMonth(now));
    const to = toIsoDate(endOfMonth(now));
    const [b, t] = await Promise.all([
      listBudgets(),
      totalsByCategory(from, to),
    ]);
    setBudgets(b);
    setTotals(t);
    setLoading(false);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const statuses: BudgetStatus[] = useMemo(() => {
    const spentMap = new Map(totals.map((t) => [t.category, t.total]));
    return budgets
      .map((b) => {
        const spent = spentMap.get(b.category) ?? 0;
        const remaining = b.monthly_limit - spent;
        const pct = b.monthly_limit > 0 ? spent / b.monthly_limit : 0;
        return {
          category: b.category,
          limit: b.monthly_limit,
          spent,
          remaining,
          pct,
          state: statusFor(spent, b.monthly_limit),
        };
      })
      .sort((a, b) => b.pct - a.pct);
  }, [budgets, totals]);

  const summary = useMemo(() => {
    const limit = statuses.reduce((s, b) => s + b.limit, 0);
    const spent = statuses.reduce((s, b) => s + b.spent, 0);
    const overCount = statuses.filter((b) => b.state === 'over').length;
    const warningCount = statuses.filter((b) => b.state === 'warning').length;
    return { limit, spent, overCount, warningCount };
  }, [statuses]);

  return { budgets, statuses, summary, loading, refresh };
}
