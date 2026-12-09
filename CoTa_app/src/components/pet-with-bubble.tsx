import { StyleSheet, Text, View } from 'react-native';

import { PetCup, type PetExpression } from '@/components/pet-cup';
import { Fonts, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type Props = {
  /** What the pet says. */
  text: string;
  petWidth: number;
  expression?: PetExpression;
  /** Smaller speech text, for screens with more content. */
  compact?: boolean;
};

/** The pet with a speech bubble above it. */
export function PetWithBubble({ text, petWidth, expression, compact = false }: Props) {
  const colors = useTheme();
  return (
    <View style={styles.container}>
      <View style={[styles.bubble, { backgroundColor: colors.bubble, borderColor: colors.bubbleBorder }]}>
        <Text
          accessibilityRole="header"
          style={[styles.text, compact && styles.textCompact, { color: colors.bubbleText }]}>
          {text}
        </Text>
        {/* The bubble's tail: a rotated square showing only two borders. */}
        <View style={[styles.tail, { backgroundColor: colors.bubble, borderColor: colors.bubbleBorder }]} />
      </View>
      <PetCup width={petWidth} expression={expression} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: Spacing.two + Spacing.one,
  },
  bubble: {
    borderWidth: 2,
    borderRadius: Radius.large,
    paddingVertical: 12,
    paddingHorizontal: 22,
    maxWidth: 320,
  },
  text: {
    fontFamily: Fonts.title,
    fontSize: 24,
    lineHeight: 30,
    textAlign: 'center',
  },
  textCompact: {
    fontSize: 19,
    lineHeight: 24,
  },
  tail: {
    position: 'absolute',
    left: '50%',
    bottom: -10,
    width: 16,
    height: 16,
    marginLeft: -8,
    borderRightWidth: 2,
    borderBottomWidth: 2,
    transform: [{ rotate: '45deg' }],
  },
});
