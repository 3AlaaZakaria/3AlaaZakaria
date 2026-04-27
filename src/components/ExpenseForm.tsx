import DateTimePicker from '@react-native-community/datetimepicker';
import { useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { CATEGORIES } from '@/db/categories';
import { NewExpense } from '@/db/expenses';
import { colors, radius, spacing } from '@/theme';
import { fromIsoDate, toIsoDate } from '@/utils/dates';
import { RwButton } from './RwButton';
import { RwCard } from './RwCard';
import { RwChip } from './RwChip';
import { RwInput } from './RwInput';
import { RwSectionHeader } from './RwSectionHeader';
import { RwText } from './RwText';

type Props = {
  initial?: Partial<NewExpense>;
  submitLabel: string;
  onSubmit: (input: NewExpense) => Promise<void> | void;
  onCancel?: () => void;
  onDelete?: () => Promise<void> | void;
};

export function ExpenseForm({
  initial,
  submitLabel,
  onSubmit,
  onCancel,
  onDelete,
}: Props) {
  const [amount, setAmount] = useState<string>(
    initial?.amount != null ? String(initial.amount) : '',
  );
  const [category, setCategory] = useState<string>(
    initial?.category ?? CATEGORIES[0].id,
  );
  const [note, setNote] = useState<string>(initial?.note ?? '');
  const [spentAt, setSpentAt] = useState<string>(
    initial?.spent_at ?? toIsoDate(new Date()),
  );
  const [showPicker, setShowPicker] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    const numeric = Number(amount.replace(',', '.'));
    if (!Number.isFinite(numeric) || numeric <= 0) {
      setError('Enter an amount greater than zero');
      return;
    }
    setError(null);
    setSubmitting(true);
    try {
      await onSubmit({
        amount: Number(numeric.toFixed(2)),
        category,
        note: note.trim() || null,
        spent_at: spentAt,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ScrollView
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <RwCard>
        <RwSectionHeader title="Amount" subtitle="What did you spend?" />
        <RwInput
          leading="$"
          placeholder="0.00"
          keyboardType="decimal-pad"
          value={amount}
          onChangeText={(t) => {
            setAmount(t);
            if (error) setError(null);
          }}
          error={error ?? undefined}
          containerStyle={styles.field}
        />
      </RwCard>

      <RwCard>
        <RwSectionHeader
          title="Category"
          subtitle="Pick one to keep reports tidy"
        />
        <View style={styles.chipGrid}>
          {CATEGORIES.map((cat) => {
            const selected = cat.id === category;
            return (
              <RwChip
                key={cat.id}
                label={`${cat.icon}  ${cat.label}`}
                selected={selected}
                color={cat.color}
                onPress={() => setCategory(cat.id)}
              />
            );
          })}
        </View>
      </RwCard>

      <RwCard>
        <RwSectionHeader title="Date" />
        <Pressable
          onPress={() => setShowPicker(true)}
          style={styles.dateRow}
        >
          <RwText variant="body">
            {fromIsoDate(spentAt).toLocaleDateString(undefined, {
              weekday: 'long',
              month: 'long',
              day: 'numeric',
              year: 'numeric',
            })}
          </RwText>
          <RwText variant="caption" tone="brand">
            Change
          </RwText>
        </Pressable>
        {showPicker ? (
          <DateTimePicker
            value={fromIsoDate(spentAt)}
            mode="date"
            maximumDate={new Date()}
            onChange={(event, date) => {
              if (Platform.OS !== 'ios') setShowPicker(false);
              if (event.type === 'set' && date) {
                setSpentAt(toIsoDate(date));
              }
            }}
          />
        ) : null}
      </RwCard>

      <RwCard>
        <RwSectionHeader title="Note" subtitle="Optional" />
        <RwInput
          placeholder="e.g. Lunch with team"
          value={note}
          onChangeText={setNote}
          multiline
          containerStyle={styles.field}
        />
      </RwCard>

      <View style={styles.actions}>
        <RwButton
          label={submitting ? 'Saving…' : submitLabel}
          onPress={handleSubmit}
          disabled={submitting}
          fullWidth
          size="lg"
        />
        {onCancel ? (
          <RwButton
            label="Cancel"
            variant="secondary"
            onPress={onCancel}
            fullWidth
          />
        ) : null}
        {onDelete ? (
          <RwButton
            label="Delete expense"
            variant="ghost"
            onPress={onDelete}
            fullWidth
          />
        ) : null}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: spacing.lg,
    gap: spacing.lg,
    paddingBottom: spacing['3xl'],
  },
  field: {
    marginTop: spacing.md,
  },
  chipGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  dateRow: {
    marginTop: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.neutral.border,
    backgroundColor: colors.neutral.surface,
  },
  actions: {
    gap: spacing.md,
    marginTop: spacing.sm,
  },
});
