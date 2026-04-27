import { StyleSheet, View } from 'react-native';
import Svg, { Circle, G, Path, Text as SvgText } from 'react-native-svg';
import { colors, spacing } from '@/theme';
import { RwText } from './RwText';

export type DonutSlice = {
  label: string;
  value: number;
  color: string;
};

type Props = {
  data: DonutSlice[];
  size?: number;
  centerLabel?: string;
  centerValue?: string;
};

function polar(cx: number, cy: number, r: number, angleRad: number) {
  return { x: cx + r * Math.cos(angleRad), y: cy + r * Math.sin(angleRad) };
}

function arcPath(
  cx: number,
  cy: number,
  rOuter: number,
  rInner: number,
  startAngle: number,
  endAngle: number,
) {
  const largeArc = endAngle - startAngle > Math.PI ? 1 : 0;
  const p1 = polar(cx, cy, rOuter, startAngle);
  const p2 = polar(cx, cy, rOuter, endAngle);
  const p3 = polar(cx, cy, rInner, endAngle);
  const p4 = polar(cx, cy, rInner, startAngle);
  return [
    `M ${p1.x} ${p1.y}`,
    `A ${rOuter} ${rOuter} 0 ${largeArc} 1 ${p2.x} ${p2.y}`,
    `L ${p3.x} ${p3.y}`,
    `A ${rInner} ${rInner} 0 ${largeArc} 0 ${p4.x} ${p4.y}`,
    'Z',
  ].join(' ');
}

export function RwDonutChart({
  data,
  size = 200,
  centerLabel,
  centerValue,
}: Props) {
  const total = data.reduce((sum, s) => sum + s.value, 0);
  const cx = size / 2;
  const cy = size / 2;
  const rOuter = size / 2 - 4;
  const rInner = rOuter * 0.62;

  if (total <= 0) {
    return (
      <View style={[styles.wrap, { width: size, height: size }]}>
        <Svg width={size} height={size}>
          <Circle
            cx={cx}
            cy={cy}
            r={(rOuter + rInner) / 2}
            stroke={colors.neutral.divider}
            strokeWidth={rOuter - rInner}
            fill="none"
          />
        </Svg>
        <View style={styles.center} pointerEvents="none">
          <RwText variant="overline" tone="subtle">
            {centerLabel ?? 'Total'}
          </RwText>
          <RwText variant="h2">—</RwText>
        </View>
      </View>
    );
  }

  let cursor = -Math.PI / 2;

  return (
    <View style={[styles.wrap, { width: size, height: size }]}>
      <Svg width={size} height={size}>
        <G>
          {data.map((s, i) => {
            const sweep = (s.value / total) * Math.PI * 2;
            // Avoid degenerate paths for zero-value slices.
            if (sweep <= 0) return null;
            const start = cursor;
            const end = cursor + sweep;
            cursor = end;
            // Slight gap between slices for Redwood crispness.
            return (
              <Path
                key={`${s.label}-${i}`}
                d={arcPath(cx, cy, rOuter, rInner, start, end - 0.01)}
                fill={s.color}
              />
            );
          })}
          {data.length > 1 ? (
            <Circle cx={cx} cy={cy} r={rInner} fill={colors.neutral.surface} />
          ) : null}
          <SvgText
            x={cx}
            y={cy + 4}
            fontSize={1}
            fill="transparent"
            textAnchor="middle"
          >
            .
          </SvgText>
        </G>
      </Svg>
      <View style={styles.center} pointerEvents="none">
        {centerLabel ? (
          <RwText variant="overline" tone="subtle">
            {centerLabel}
          </RwText>
        ) : null}
        {centerValue ? <RwText variant="h1">{centerValue}</RwText> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  center: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
});
