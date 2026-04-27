import { StyleSheet, View, ViewStyle } from 'react-native';
import { colors, radius } from '@/theme';

type Tone = 'safe' | 'warning' | 'over';

type Props = {
  value: number; // 0..1+
  tone?: Tone;
  trackColor?: string;
  fillColor?: string;
  height?: number;
  style?: ViewStyle;
};

const toneFill: Record<Tone, string> = {
  safe: colors.semantic.success,
  warning: colors.semantic.warning,
  over: colors.semantic.danger,
};

export function RwProgress({
  value,
  tone = 'safe',
  trackColor,
  fillColor,
  height = 8,
  style,
}: Props) {
  const pct = Math.max(0, Math.min(1, value));
  return (
    <View
      style={[
        styles.track,
        {
          backgroundColor: trackColor ?? colors.neutral.divider,
          height,
          borderRadius: height / 2,
        },
        style,
      ]}
    >
      <View
        style={[
          styles.fill,
          {
            width: `${pct * 100}%`,
            backgroundColor: fillColor ?? toneFill[tone],
            borderRadius: height / 2,
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    width: '100%',
    overflow: 'hidden',
    borderRadius: radius.pill,
  },
  fill: {
    height: '100%',
  },
});
