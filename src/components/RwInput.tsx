import { useState } from 'react';
import {
  StyleSheet,
  TextInput,
  TextInputProps,
  View,
  ViewStyle,
} from 'react-native';
import { colors, radius, spacing, typography } from '@/theme';
import { RwText } from './RwText';

type Props = TextInputProps & {
  label?: string;
  hint?: string;
  error?: string;
  leading?: string;
  containerStyle?: ViewStyle;
};

export function RwInput({
  label,
  hint,
  error,
  leading,
  containerStyle,
  style,
  ...rest
}: Props) {
  const [focused, setFocused] = useState(false);
  return (
    <View style={containerStyle}>
      {label ? (
        <RwText variant="caption" tone="muted" style={styles.label}>
          {label.toUpperCase()}
        </RwText>
      ) : null}
      <View
        style={[
          styles.field,
          focused && styles.fieldFocused,
          error && styles.fieldError,
        ]}
      >
        {leading ? (
          <RwText variant="bodyStrong" tone="muted" style={styles.leading}>
            {leading}
          </RwText>
        ) : null}
        <TextInput
          {...rest}
          onFocus={(e) => {
            setFocused(true);
            rest.onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            rest.onBlur?.(e);
          }}
          placeholderTextColor={colors.neutral.inkSubtle}
          style={[styles.input, style]}
        />
      </View>
      {error ? (
        <RwText variant="caption" tone="danger" style={styles.helper}>
          {error}
        </RwText>
      ) : hint ? (
        <RwText variant="caption" tone="subtle" style={styles.helper}>
          {hint}
        </RwText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    marginBottom: spacing.xs,
  },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.neutral.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.neutral.border,
    paddingHorizontal: spacing.md,
    minHeight: 48,
  },
  fieldFocused: {
    borderColor: colors.brand.redwood,
    shadowColor: colors.brand.redwood,
    shadowOpacity: 0.12,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 0 },
  },
  fieldError: {
    borderColor: colors.semantic.danger,
  },
  leading: {
    marginRight: spacing.sm,
  },
  input: {
    flex: 1,
    ...typography.body,
    color: colors.neutral.ink,
    paddingVertical: spacing.sm,
  },
  helper: {
    marginTop: spacing.xs,
  },
});
