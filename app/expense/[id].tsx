import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ExpenseForm, RwText } from '@/components';
import { Expense, deleteExpense, getExpense, updateExpense } from '@/db/expenses';
import { colors, spacing } from '@/theme';

export default function EditExpenseScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [expense, setExpense] = useState<Expense | null | undefined>(undefined);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const numericId = Number(id);
      if (!Number.isFinite(numericId)) {
        setExpense(null);
        return;
      }
      const found = await getExpense(numericId);
      if (!cancelled) setExpense(found);
    })();
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (expense === undefined) {
    return (
      <SafeAreaView style={styles.safe}>
        <RwText variant="body" tone="muted" style={styles.center}>
          Loading…
        </RwText>
      </SafeAreaView>
    );
  }

  if (expense === null) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.center}>
          <RwText variant="h2">Expense not found</RwText>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ExpenseForm
        initial={expense}
        submitLabel="Save changes"
        onSubmit={async (input) => {
          await updateExpense(expense.id, input);
          router.back();
        }}
        onCancel={() => router.back()}
        onDelete={() => {
          Alert.alert('Delete expense?', 'This cannot be undone.', [
            { text: 'Cancel', style: 'cancel' },
            {
              text: 'Delete',
              style: 'destructive',
              onPress: async () => {
                await deleteExpense(expense.id);
                router.back();
              },
            },
          ]);
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.neutral.canvas,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
  },
});
