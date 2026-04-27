import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useMemo } from 'react';
import { RefreshControl, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  BarDatum,
  DonutSlice,
  LegendItem,
  RwBarChart,
  RwButton,
  RwCard,
  RwDonutChart,
  RwLegend,
  RwProgress,
  RwSectionHeader,
  RwStatCard,
  RwText,
} from '@/components';
import { getCategory } from '@/db/categories';
import { useBudgets } from '@/hooks/useBudgets';
import { useDashboard } from '@/hooks/useDashboard';
import { colors, spacing } from '@/theme';
import {
  formatCurrency,
  formatCurrencyCompact,
} from '@/utils/currency';
import {
  dayLabelShort,
  eachDayInRange,
  formatMonthLabel,
} from '@/utils/dates';

export default function DashboardScreen() {
  const router = useRouter();
  const { data, loading, refresh } = useDashboard();
  const { statuses: budgetStatuses, summary: budgetSummary, refresh: refreshBudgets } =
    useBudgets();

  useFocusEffect(
    useCallback(() => {
      refresh();
      refreshBudgets();
    }, [refresh, refreshBudgets]),
  );

  const monthLabel = formatMonthLabel(new Date());

  const monthChange = useMemo(() => {
    if (!data) return null;
    const prev = data.prevMonthTotal;
    if (prev <= 0) {
      return data.monthTotal > 0
        ? { direction: 'up' as const, label: 'New activity' }
        : { direction: 'flat' as const, label: 'No prior data' };
    }
    const pct = ((data.monthTotal - prev) / prev) * 100;
    if (Math.abs(pct) < 0.5) {
      return { direction: 'flat' as const, label: 'vs last month' };
    }
    return {
      direction: pct > 0 ? ('up' as const) : ('down' as const),
      label: `${pct > 0 ? '+' : ''}${pct.toFixed(0)}% vs last month`,
    };
  }, [data]);

  const dailyAverage = useMemo(() => {
    if (!data) return 0;
    const today = new Date();
    const dayOfMonth = today.getDate();
    return data.monthTotal / Math.max(dayOfMonth, 1);
  }, [data]);

  const donutData: DonutSlice[] = useMemo(() => {
    if (!data) return [];
    return data.byCategory.map((row) => {
      const cat = getCategory(row.category);
      return { label: cat.label, value: row.total, color: cat.color };
    });
  }, [data]);

  const legendItems: LegendItem[] = useMemo(() => {
    if (!data) return [];
    const total = data.monthTotal || 1;
    return data.byCategory.slice(0, 6).map((row) => {
      const cat = getCategory(row.category);
      return {
        label: `${cat.icon}  ${cat.label}`,
        color: cat.color,
        value: formatCurrency(row.total),
        share: row.total / total,
      };
    });
  }, [data]);

  const barData: BarDatum[] = useMemo(() => {
    if (!data) return [];
    const totalsByDay = new Map(data.byDay.map((d) => [d.day, d.total]));
    const days = eachDayInRange(data.rangeFrom, data.rangeTo);
    return days.map((d) => ({
      label: dayLabelShort(d),
      value: totalsByDay.get(d) ?? 0,
    }));
  }, [data]);

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={loading}
            onRefresh={refresh}
            tintColor={colors.brand.redwood}
          />
        }
      >
        <View style={styles.header}>
          <View>
            <RwText variant="overline" tone="brand">
              Redwood Expenses
            </RwText>
            <RwText variant="display">Dashboard</RwText>
            <RwText variant="caption" tone="muted">
              {monthLabel}
            </RwText>
          </View>
        </View>

        <View style={styles.statRow}>
          <View style={styles.statCol}>
            <RwStatCard
              label="This month"
              value={formatCurrency(data?.monthTotal ?? 0)}
              helper={`${data?.monthCount ?? 0} entries`}
              trend={monthChange ?? undefined}
              accent={colors.brand.redwood}
            />
          </View>
          <View style={styles.statCol}>
            <RwStatCard
              label="Daily average"
              value={formatCurrency(dailyAverage)}
              helper="Month-to-date"
              accent={colors.accent.navy}
            />
          </View>
        </View>

        {budgetStatuses.length ? (
          <RwCard>
            <RwSectionHeader
              title="Budgets"
              subtitle={
                budgetSummary.overCount > 0
                  ? `${budgetSummary.overCount} category over limit`
                  : budgetSummary.warningCount > 0
                  ? `${budgetSummary.warningCount} approaching limit`
                  : 'On track this month'
              }
              actionLabel="Manage"
              onAction={() => router.push('/(tabs)/budgets')}
            />
            <View style={styles.budgetList}>
              {budgetStatuses.slice(0, 3).map((status) => {
                const cat = getCategory(status.category);
                return (
                  <View key={status.category} style={styles.budgetRow}>
                    <View style={styles.budgetHeader}>
                      <RwText variant="bodyStrong">
                        {cat.icon}  {cat.label}
                      </RwText>
                      <RwText
                        variant="caption"
                        tone={
                          status.state === 'over'
                            ? 'danger'
                            : status.state === 'warning'
                            ? 'muted'
                            : 'success'
                        }
                      >
                        {formatCurrency(status.spent)} / {formatCurrency(status.limit)}
                      </RwText>
                    </View>
                    <RwProgress
                      value={Math.min(status.pct, 1)}
                      tone={status.state}
                    />
                  </View>
                );
              })}
            </View>
          </RwCard>
        ) : (
          <RwCard>
            <RwSectionHeader
              title="Set a budget"
              subtitle="Stay ahead by capping each category"
              actionLabel="Open"
              onAction={() => router.push('/(tabs)/budgets')}
            />
          </RwCard>
        )}

        <RwCard>
          <RwSectionHeader
            title="Spending by category"
            subtitle="Where your money went this month"
          />
          <View style={styles.donutWrap}>
            <RwDonutChart
              data={donutData}
              size={200}
              centerLabel="Total"
              centerValue={formatCurrencyCompact(data?.monthTotal ?? 0)}
            />
          </View>
          {legendItems.length ? (
            <RwLegend items={legendItems} />
          ) : (
            <RwText variant="caption" tone="muted" style={styles.empty}>
              Add an expense to see your category breakdown.
            </RwText>
          )}
        </RwCard>

        <RwCard>
          <RwSectionHeader
            title="Daily activity"
            subtitle="Spend per day this month"
          />
          <View style={styles.chartSpacer}>
            <RwBarChart data={barData} formatValue={formatCurrencyCompact} />
          </View>
        </RwCard>

        <RwButton
          label="+ Record an expense"
          onPress={() => router.push('/(tabs)/add')}
          fullWidth
          size="lg"
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.neutral.canvas,
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing['3xl'],
    gap: spacing.lg,
  },
  header: {
    gap: spacing.xs,
  },
  statRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  statCol: {
    flex: 1,
  },
  donutWrap: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
  chartSpacer: {
    paddingTop: spacing.md,
  },
  empty: {
    textAlign: 'center',
    paddingVertical: spacing.lg,
  },
  budgetList: {
    marginTop: spacing.md,
    gap: spacing.md,
  },
  budgetRow: {
    gap: spacing.xs,
  },
  budgetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
