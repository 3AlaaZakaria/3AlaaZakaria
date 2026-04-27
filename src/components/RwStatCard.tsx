import { StyleSheet, View } from 'react-native';
import { colors, spacing } from '@/theme';
import { RwCard } from './RwCard';
import { RwText } from './RwText';

type Trend = { direction: 'up' | 'down' | 'flat'; label: string };

type Props = {
  label: string;
  value: string;
  helper?: string;
  trend?: Trend;
  accent?: string;
};

export function RwStatCard({ label, value, helper, trend, accent }: Props) {
  const trendTone =
    trend?.direction === 'up'
      ? 'danger' // spending up = bad
      : trend?.direction === 'down'
      ? 'success'
      : 'muted';
  const trendGlyph =
    trend?.direction === 'up' ? '▲' : trend?.direction === 'down' ? '▼' : '●';

  return (
    <RwCard style={styles.card}>
      <View style={styles.row}>
        <View
          style={[
            styles.accentBar,
            { backgroundColor: accent ?? colors.brand.redwood },
          ]}
        />
        <View style={styles.body}>
          <RwText variant="overline" tone="subtle">
            {label}
          </RwText>
          <RwText variant="metric" style={styles.value}>
            {value}
          </RwText>
          <View style={styles.footer}>
            {helper ? (
              <RwText variant="caption" tone="muted">
                {helper}
              </RwText>
            ) : null}
            {trend ? (
              <RwText variant="caption" tone={trendTone}>
                {trendGlyph} {trend.label}
              </RwText>
            ) : null}
          </View>
        </View>
      </View>
    </RwCard>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 0,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    minHeight: 96,
  },
  accentBar: {
    width: 4,
  },
  body: {
    flex: 1,
    padding: spacing.lg,
    justifyContent: 'center',
    gap: spacing.xs,
  },
  value: {
    marginTop: spacing.xs,
  },
  footer: {
    marginTop: spacing.xs,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.sm,
  },
});
