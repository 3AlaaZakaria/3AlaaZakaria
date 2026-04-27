import { Pressable, StyleSheet, ViewStyle } from 'react-native';
import { colors, radius, spacing } from '@/theme';
import { RwText } from './RwText';

type Props = {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  color?: string;
  style?: ViewStyle;
};

export function RwChip({ label, selected, onPress, color, style }: Props) {
  const accent = color ?? colors.brand.redwood;
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.chip,
        selected && {
          backgroundColor: accent,
          borderColor: accent,
        },
        style,
      ]}
    >
      <RwText
        variant="caption"
        tone={selected ? 'inverse' : 'muted'}
        style={styles.label}
      >
        {label}
      </RwText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.neutral.border,
    backgroundColor: colors.neutral.surface,
    paddingVertical: spacing.xs + 2,
    paddingHorizontal: spacing.md,
  },
  label: {
    letterSpacing: 0.6,
  },
});
