import { Pressable, StyleSheet, View } from 'react-native';
import { spacing } from '@/theme';
import { RwText } from './RwText';

type Props = {
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onAction?: () => void;
};

export function RwSectionHeader({ title, subtitle, actionLabel, onAction }: Props) {
  return (
    <View style={styles.row}>
      <View style={styles.text}>
        <RwText variant="h2">{title}</RwText>
        {subtitle ? (
          <RwText variant="caption" tone="muted">
            {subtitle}
          </RwText>
        ) : null}
      </View>
      {actionLabel ? (
        <Pressable onPress={onAction} hitSlop={8}>
          <RwText variant="bodyStrong" tone="brand">
            {actionLabel}
          </RwText>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  text: {
    flex: 1,
    gap: 2,
  },
});
