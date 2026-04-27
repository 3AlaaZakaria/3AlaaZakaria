import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ExpenseForm, RwText } from '@/components';
import { addExpense } from '@/db/expenses';
import { colors, spacing } from '@/theme';

export default function AddExpenseScreen() {
  const router = useRouter();
  const [key, setKey] = useState(0);

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <RwText variant="overline" tone="brand">
          New entry
        </RwText>
        <RwText variant="h1">Record an expense</RwText>
        <RwText variant="caption" tone="muted">
          Saved instantly to your device.
        </RwText>
      </View>
      <ExpenseForm
        key={key}
        submitLabel="Save expense"
        onSubmit={async (input) => {
          await addExpense(input);
          setKey((n) => n + 1);
          router.replace('/(tabs)/expenses');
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
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    gap: spacing.xs,
  },
});
