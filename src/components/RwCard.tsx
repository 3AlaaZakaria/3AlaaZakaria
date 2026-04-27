import { ReactNode } from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { colors, elevation, radius, spacing } from '@/theme';

type Props = {
  children: ReactNode;
  style?: ViewStyle | ViewStyle[];
  padded?: boolean;
  tone?: 'surface' | 'alt';
};

export function RwCard({ children, style, padded = true, tone = 'surface' }: Props) {
  return (
    <View
      style={[
        styles.card,
        tone === 'alt' && styles.alt,
        padded && styles.padded,
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.neutral.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.neutral.border,
    ...elevation.card,
  },
  alt: {
    backgroundColor: colors.neutral.surfaceAlt,
  },
  padded: {
    padding: spacing.lg,
  },
});
