import { StyleSheet, View } from 'react-native';
import Svg, { G, Line, Rect, Text as SvgText } from 'react-native-svg';
import { colors, spacing } from '@/theme';
import { RwText } from './RwText';

export type BarDatum = { label: string; value: number };

type Props = {
  data: BarDatum[];
  height?: number;
  formatValue?: (n: number) => string;
};

const PADDING = { top: 16, right: 12, bottom: 28, left: 12 };

export function RwBarChart({
  data,
  height = 180,
  formatValue = (n) => n.toFixed(0),
}: Props) {
  if (!data.length) {
    return (
      <View style={[styles.empty, { height }]}>
        <RwText variant="caption" tone="muted">
          No data yet
        </RwText>
      </View>
    );
  }

  const chartHeight = height;
  const max = Math.max(...data.map((d) => d.value), 1);
  const inner = {
    width: 320,
    height: chartHeight - PADDING.top - PADDING.bottom,
  };
  const barGap = 6;
  const barWidth = Math.max(
    8,
    (inner.width - barGap * (data.length - 1)) / data.length,
  );

  return (
    <View style={styles.wrap}>
      <Svg
        viewBox={`0 0 ${inner.width + PADDING.left + PADDING.right} ${chartHeight}`}
        width="100%"
        height={chartHeight}
        preserveAspectRatio="xMidYMid meet"
      >
        <G x={PADDING.left} y={PADDING.top}>
          {[0.25, 0.5, 0.75, 1].map((p) => (
            <Line
              key={p}
              x1={0}
              x2={inner.width}
              y1={inner.height * (1 - p)}
              y2={inner.height * (1 - p)}
              stroke={colors.neutral.divider}
              strokeWidth={1}
            />
          ))}
          {data.map((d, i) => {
            const h = (d.value / max) * inner.height;
            const x = i * (barWidth + barGap);
            const y = inner.height - h;
            return (
              <G key={`${d.label}-${i}`}>
                <Rect
                  x={x}
                  y={y}
                  width={barWidth}
                  height={Math.max(2, h)}
                  rx={4}
                  fill={colors.brand.redwood}
                  opacity={0.9}
                />
                <SvgText
                  x={x + barWidth / 2}
                  y={inner.height + 16}
                  fontSize={10}
                  fill={colors.neutral.inkSubtle}
                  textAnchor="middle"
                >
                  {d.label}
                </SvgText>
              </G>
            );
          })}
        </G>
      </Svg>
      <View style={styles.scale}>
        <RwText variant="caption" tone="subtle">
          0
        </RwText>
        <RwText variant="caption" tone="subtle">
          {formatValue(max)}
        </RwText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: spacing.xs,
  },
  scale: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xs,
  },
  empty: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
