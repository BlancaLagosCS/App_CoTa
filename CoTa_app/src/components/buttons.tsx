import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, type StyleProp, type ViewStyle } from 'react-native';

import { Fonts, MinTouchSize, Radius } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type ButtonProps = {
  label: string;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
};

/** Filled button for the main action of a screen. */
export function PrimaryButton({ label, onPress, style }: ButtonProps) {
  const colors = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.big, { backgroundColor: colors.primary }, pressed && styles.pressed, style]}>
      <Text style={[styles.bigText, { color: colors.onPrimary }]}>{label}</Text>
    </Pressable>
  );
}

/** Outlined button for a secondary action. */
export function SecondaryButton({ label, onPress, style }: ButtonProps) {
  const colors = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.big,
        styles.outlined,
        { borderColor: colors.chipBorder },
        pressed && styles.pressed,
        style,
      ]}>
      <Text style={[styles.bigText, { color: colors.text }]}>{label}</Text>
    </Pressable>
  );
}

type RoundIconButtonProps = {
  /** Read by screen readers, since the button only shows an icon. */
  accessibilityLabel: string;
  onPress: () => void;
  children: ReactNode;
};

/** Round button with only an icon inside (e.g. the feather and the balance). */
export function RoundIconButton({ accessibilityLabel, onPress, children }: RoundIconButtonProps) {
  const colors = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      style={({ pressed }) => [
        styles.round,
        { backgroundColor: colors.card, borderColor: colors.chipBorder },
        pressed && styles.pressed,
      ]}>
      {children}
    </Pressable>
  );
}

type ChipProps = {
  label: string;
  onPress: () => void;
  selected?: boolean;
  /** Dashed outline, used for the "+ Otra" chip. */
  dashed?: boolean;
  accessibilityLabel?: string;
};

/** A pill-shaped choice, like the emotion words. */
export function Chip({ label, onPress, selected = false, dashed = false, accessibilityLabel }: ChipProps) {
  const colors = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ selected }}
      onPress={onPress}
      style={({ pressed }) => [
        styles.chip,
        {
          backgroundColor: selected ? colors.chipSelected : dashed ? 'transparent' : colors.chip,
          borderColor: selected ? colors.chipSelected : colors.chipBorder,
          borderStyle: dashed ? 'dashed' : 'solid',
        },
        pressed && styles.pressed,
      ]}>
      <Text style={[styles.chipText, { color: selected ? colors.onChipSelected : colors.text }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  big: {
    minHeight: 52,
    borderRadius: Radius.medium,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  outlined: {
    borderWidth: 2,
    backgroundColor: 'transparent',
  },
  bigText: {
    fontFamily: Fonts.bodyExtraBold,
    fontSize: 16,
  },
  round: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chip: {
    minHeight: MinTouchSize,
    paddingHorizontal: 15,
    borderRadius: Radius.round,
    borderWidth: 2,
    justifyContent: 'center',
  },
  chipText: {
    fontFamily: Fonts.bodyBold,
    fontSize: 15,
  },
  pressed: {
    opacity: 0.7,
  },
});
