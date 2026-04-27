import { useCallback, useEffect, useState } from 'react';
import {
  CategoryTotal,
  DayTotal,
  rangeTotal,
  totalsByCategory,
  totalsByDay,
} from '@/db/expenses';
import {
  endOfMonth,
  endOfPrevMonth,
  startOfMonth,
  startOfPrevMonth,
  toIsoDate,
} from '@/utils/dates';

export type DashboardData = {
  monthTotal: number;
  monthCount: number;
  prevMonthTotal: number;
  byCategory: CategoryTotal[];
  byDay: DayTotal[];
  rangeFrom: string;
  rangeTo: string;
};

export function useDashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    const now = new Date();
    const from = toIsoDate(startOfMonth(now));
    const to = toIsoDate(endOfMonth(now));
    const prevFrom = toIsoDate(startOfPrevMonth(now));
    const prevTo = toIsoDate(endOfPrevMonth(now));

    const [thisMonth, prevMonth, byCategory, byDay] = await Promise.all([
      rangeTotal(from, to),
      rangeTotal(prevFrom, prevTo),
      totalsByCategory(from, to),
      totalsByDay(from, to),
    ]);

    setData({
      monthTotal: thisMonth.total,
      monthCount: thisMonth.count,
      prevMonthTotal: prevMonth.total,
      byCategory,
      byDay,
      rangeFrom: from,
      rangeTo: to,
    });
    setLoading(false);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { data, loading, refresh };
}
