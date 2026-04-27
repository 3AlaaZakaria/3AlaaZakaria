import { StyleSheet, View } from 'react-native';
import { spacing } from '@/theme';
import { RwText } from './RwText';

export type LegendItem = {
  label: string;
  color: string;
  value?: string;
  share?: number;
};

type Props = {
  items: LegendItem[];
};

export function RwLegend({ items }: Props) {
  return (
    <View style={styles.list}>
      {items.map((item) => (
        <View key={item.label} style={styles.row}>
          <View style={[styles.swatch, { backgroundColor: item.color }]} />
          <View style={styles.text}>
            <RwText variant="body">{item.label}</RwText>
            {item.share != null ? (
              <RwText variant="caption" tone="muted">
                {(item.share * 100).toFixed(0)}%
              </RwText>
            ) : null}
          </View>
          {item.value ? (
            <RwText variant="bodyStrong">{item.value}</RwText>
          ) : null}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  swatch: {
    width: 12,
    height: 12,
    borderRadius: 3,
  },
  text: {
    flex: 1,
  },
});
