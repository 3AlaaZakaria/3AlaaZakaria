import { Text, TextProps, TextStyle } from 'react-native';
import { colors, typography } from '@/theme';

type Variant = keyof typeof typography;
type Tone = 'default' | 'muted' | 'subtle' | 'brand' | 'inverse' | 'danger' | 'success';

const toneColor: Record<Tone, string> = {
  default: colors.neutral.ink,
  muted: colors.neutral.inkMuted,
  subtle: colors.neutral.inkSubtle,
  brand: colors.brand.redwood,
  inverse: colors.neutral.surface,
  danger: colors.semantic.danger,
  success: colors.semantic.success,
};

type Props = TextProps & {
  variant?: Variant;
  tone?: Tone;
  style?: TextStyle | TextStyle[];
};

export function RwText({
  variant = 'body',
  tone = 'default',
  style,
  children,
  ...rest
}: Props) {
  return (
    <Text
      {...rest}
      style={[typography[variant], { color: toneColor[tone] }, style]}
    >
      {children}
    </Text>
  );
}
