import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useMemo } from 'react';
import {
  Pressable,
  RefreshControl,
  SectionList,
  StyleSheet,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RwCard, RwText } from '@/components';
import { getCategory } from '@/db/categories';
import { Expense } from '@/db/expenses';
import { useExpenses } from '@/hooks/useExpenses';
import { colors, radius, spacing } from '@/theme';
import { formatCurrency } from '@/utils/currency';
import { formatLongDate } from '@/utils/dates';

type Section = { title: string; total: number; data: Expense[] };

export default function ExpensesScreen() {
  const router = useRouter();
  const { expenses, loading, refresh } = useExpenses();

  useFocusEffect(
    useCallback(() => {
      refresh();
    }, [refresh]),
  );

  const sections: Section[] = useMemo(() => {
    const map = new Map<string, Expense[]>();
    for (const e of expenses) {
      const list = map.get(e.spent_at) ?? [];
      list.push(e);
      map.set(e.spent_at, list);
    }
    return Array.from(map.entries()).map(([day, items]) => ({
      title: day,
      total: items.reduce((sum, i) => sum + i.amount, 0),
      data: items,
    }));
  }, [expenses]);

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <RwText variant="overline" tone="brand">
          History
        </RwText>
        <RwText variant="h1">All expenses</RwText>
        <RwText variant="caption" tone="muted">
          {expenses.length} entries · tap to edit
        </RwText>
      </View>

      <SectionList
        sections={sections}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.list}
        stickySectionHeadersEnabled={false}
        refreshControl={
          <RefreshControl
            refreshing={loading}
            onRefresh={refresh}
            tintColor={colors.brand.redwood}
          />
        }
        renderSectionHeader={({ section }) => (
          <View style={styles.sectionHeader}>
            <RwText variant="caption" tone="muted">
              {formatLongDate(section.title).toUpperCase()}
            </RwText>
            <RwText variant="caption" tone="muted">
              {formatCurrency(section.total)}
            </RwText>
          </View>
        )}
        renderItem={({ item }) => {
          const cat = getCategory(item.category);
          return (
            <Pressable
              onPress={() => router.push(`/expense/${item.id}`)}
              style={({ pressed }) => [
                styles.itemPressable,
                pressed && { opacity: 0.7 },
              ]}
            >
              <RwCard style={styles.item} padded={false}>
                <View
                  style={[styles.iconWrap, { backgroundColor: cat.color + '22' }]}
                >
                  <RwText variant="h2">{cat.icon}</RwText>
                </View>
                <View style={styles.itemBody}>
                  <RwText variant="bodyStrong">{cat.label}</RwText>
                  {item.note ? (
                    <RwText variant="caption" tone="muted" numberOfLines={1}>
                      {item.note}
                    </RwText>
                  ) : null}
                </View>
                <RwText variant="bodyStrong" tone="brand">
                  {formatCurrency(item.amount)}
                </RwText>
              </RwCard>
            </Pressable>
          );
        }}
        ListEmptyComponent={
          loading ? null : (
            <RwCard style={styles.empty}>
              <RwText variant="h2">No expenses yet</RwText>
              <RwText variant="body" tone="muted">
                Tap the “Add” tab to record your first expense.
              </RwText>
            </RwCard>
          )
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.neutral.canvas,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
    gap: spacing.xs,
  },
  list: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing['3xl'],
    gap: spacing.sm,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: spacing.lg,
    paddingBottom: spacing.sm,
  },
  itemPressable: {
    marginBottom: spacing.sm,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    gap: spacing.md,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemBody: {
    flex: 1,
    gap: 2,
  },
  empty: {
    marginTop: spacing.xl,
    alignItems: 'center',
    gap: spacing.sm,
  },
});
