import { Pressable, StyleSheet, View, ViewStyle } from 'react-native';
import { colors, radius, spacing } from '@/theme';
import { RwText } from './RwText';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';
type Size = 'md' | 'lg';

type Props = {
  label: string;
  onPress?: () => void;
  variant?: Variant;
  size?: Size;
  disabled?: boolean;
  style?: ViewStyle | ViewStyle[];
  fullWidth?: boolean;
};

export function RwButton({
  label,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled,
  style,
  fullWidth,
}: Props) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.base,
        variantStyles[variant],
        size === 'lg' && styles.large,
        fullWidth && styles.fullWidth,
        pressed && !disabled && pressedStyles[variant],
        disabled && styles.disabled,
        style,
      ]}
    >
      <View style={styles.inner}>
        <RwText
          variant="bodyStrong"
          tone={
            variant === 'primary' || variant === 'danger'
              ? 'inverse'
              : variant === 'secondary'
              ? 'default'
              : 'brand'
          }
        >
          {label}
        </RwText>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  large: {
    paddingVertical: spacing.lg - 2,
    paddingHorizontal: spacing.xl,
  },
  fullWidth: {
    alignSelf: 'stretch',
  },
  inner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  disabled: {
    opacity: 0.45,
  },
});

const variantStyles: Record<Variant, ViewStyle> = {
  primary: {
    backgroundColor: colors.brand.redwood,
  },
  secondary: {
    backgroundColor: colors.neutral.surface,
    borderColor: colors.neutral.border,
  },
  ghost: {
    backgroundColor: 'transparent',
  },
  danger: {
    backgroundColor: colors.semantic.danger,
  },
};

const pressedStyles: Record<Variant, ViewStyle> = {
  primary: { backgroundColor: colors.brand.redwoodDark },
  secondary: { backgroundColor: colors.neutral.surfaceAlt },
  ghost: { backgroundColor: colors.brand.redwoodSoft },
  danger: { opacity: 0.85 },
};
