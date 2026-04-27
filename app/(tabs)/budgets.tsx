import { useFocusEffect } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import {
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  RwButton,
  RwCard,
  RwInput,
  RwProgress,
  RwSectionHeader,
  RwStatCard,
  RwText,
} from '@/components';
import { CATEGORIES, getCategory } from '@/db/categories';
import { setBudget } from '@/db/budgets';
import { useBudgets } from '@/hooks/useBudgets';
import { colors, radius, spacing } from '@/theme';
import { formatCurrency } from '@/utils/currency';

export default function BudgetsScreen() {
  const { statuses, summary, loading, refresh } = useBudgets();
  const [editing, setEditing] = useState<string | null>(null);
  const [draft, setDraft] = useState('');

  useFocusEffect(
    useCallback(() => {
      refresh();
    }, [refresh]),
  );

  const statusByCategory = useMemo(
    () => new Map(statuses.map((s) => [s.category, s])),
    [statuses],
  );

  const overallTone =
    summary.overCount > 0
      ? 'danger'
      : summary.warningCount > 0
      ? 'warning'
      : 'success';
  const overallAccent =
    summary.overCount > 0
      ? colors.semantic.danger
      : summary.warningCount > 0
      ? colors.semantic.warning
      : colors.semantic.success;

  const startEdit = (categoryId: string) => {
    const existing = statusByCategory.get(categoryId)?.limit;
    setDraft(existing ? String(existing) : '');
    setEditing(categoryId);
  };

  const saveEdit = async () => {
    if (!editing) return;
    const value = Number(draft.replace(',', '.'));
    if (Number.isFinite(value) && value >= 0) {
      await setBudget(editing, value);
      await refresh();
    }
    setEditing(null);
    setDraft('');
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        refreshControl={
          <RefreshControl
            refreshing={loading}
            onRefresh={refresh}
            tintColor={colors.brand.redwood}
          />
        }
      >
        <View style={styles.header}>
          <RwText variant="overline" tone="brand">
            Plan
          </RwText>
          <RwText variant="display">Budgets</RwText>
          <RwText variant="caption" tone="muted">
            Set a monthly limit per category and track progress in real time.
          </RwText>
        </View>

        <RwStatCard
          label="Total monthly limit"
          value={formatCurrency(summary.limit)}
          helper={`${formatCurrency(summary.spent)} spent · ${formatCurrency(
            Math.max(summary.limit - summary.spent, 0),
          )} remaining`}
          accent={overallAccent}
          trend={
            summary.overCount > 0
              ? { direction: 'up', label: `${summary.overCount} over` }
              : summary.warningCount > 0
              ? { direction: 'flat', label: `${summary.warningCount} near limit` }
              : { direction: 'down', label: 'On track' }
          }
        />

        <RwCard padded={false}>
          <View style={styles.sectionPad}>
            <RwSectionHeader
              title="Category limits"
              subtitle="Tap any row to set or adjust"
            />
          </View>
          {CATEGORIES.map((cat, idx) => {
            const status = statusByCategory.get(cat.id);
            const isEditing = editing === cat.id;
            return (
              <View
                key={cat.id}
                style={[styles.row, idx === 0 && styles.rowFirst]}
              >
                <Pressable
                  onPress={() => startEdit(cat.id)}
                  style={styles.rowHeader}
                >
                  <View
                    style={[
                      styles.iconWrap,
                      { backgroundColor: cat.color + '22' },
                    ]}
                  >
                    <RwText variant="h2">{cat.icon}</RwText>
                  </View>
                  <View style={styles.rowText}>
                    <RwText variant="bodyStrong">{cat.label}</RwText>
                    <RwText
                      variant="caption"
                      tone={status ? 'muted' : 'subtle'}
                    >
                      {status
                        ? `${formatCurrency(status.spent)} of ${formatCurrency(
                            status.limit,
                          )}`
                        : 'No budget set'}
                    </RwText>
                  </View>
                  <RwText variant="caption" tone="brand">
                    {status ? 'EDIT' : 'SET'}
                  </RwText>
                </Pressable>

                {status ? (
                  <View style={styles.progressWrap}>
                    <RwProgress
                      value={Math.min(status.pct, 1)}
                      tone={status.state}
                    />
                    <View style={styles.progressMeta}>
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
                        {(status.pct * 100).toFixed(0)}%
                        {status.state === 'over' ? ' · over budget' : ''}
                        {status.state === 'warning' ? ' · close to limit' : ''}
                      </RwText>
                      <RwText variant="caption" tone="muted">
                        {status.remaining >= 0
                          ? `${formatCurrency(status.remaining)} left`
                          : `${formatCurrency(-status.remaining)} over`}
                      </RwText>
                    </View>
                  </View>
                ) : null}

                {isEditing ? (
                  <View style={styles.editor}>
                    <RwInput
                      autoFocus
                      leading="$"
                      placeholder="0.00"
                      keyboardType="decimal-pad"
                      value={draft}
                      onChangeText={setDraft}
                      hint="Set to 0 to remove this budget."
                    />
                    <View style={styles.editorActions}>
                      <RwButton
                        label="Save"
                        onPress={saveEdit}
                        size="md"
                        style={styles.flex1}
                      />
                      <RwButton
                        label="Cancel"
                        variant="secondary"
                        onPress={() => {
                          setEditing(null);
                          setDraft('');
                        }}
                        style={styles.flex1}
                      />
                    </View>
                  </View>
                ) : null}
              </View>
            );
          })}
        </RwCard>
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
  sectionPad: {
    padding: spacing.lg,
    paddingBottom: 0,
  },
  row: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.neutral.divider,
    gap: spacing.sm,
  },
  rowFirst: {
    borderTopWidth: 0,
    paddingTop: spacing.lg,
  },
  rowHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowText: {
    flex: 1,
    gap: 2,
  },
  progressWrap: {
    gap: spacing.xs,
    paddingLeft: 56,
  },
  progressMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  editor: {
    paddingLeft: 56,
    gap: spacing.sm,
  },
  editorActions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  flex1: {
    flex: 1,
  },
});

