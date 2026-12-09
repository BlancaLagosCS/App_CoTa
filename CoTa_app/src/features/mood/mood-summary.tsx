import { Pressable, StyleSheet, Text, View } from 'react-native';

import { AppText } from '@/components/app-text';
import { MoodFace } from '@/components/mood-face';
import { Fonts, MinTouchSize, Radius } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { Mood } from '@/features/mood/data';

type Props = {
  mood: Mood;
  /** The chosen word, or the mood's label when no word was chosen. */
  text: string;
  /** Shows a "Cambiar" link to pick another face. */
  onChange?: () => void;
};

/** Card at the top of the screen: "Te sientes ..." with the chosen face. */
export function MoodSummary({ mood, text, onChange }: Props) {
  const colors = useTheme();
  return (
    <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
      <View style={[styles.face, { backgroundColor: colors.moodFaces[mood.score - 1] }]}>
        <MoodFace score={mood.score} size={34} />
      </View>
      <View accessible style={styles.texts}>
        <AppText variant="caption" muted>
          Te sientes
        </AppText>
        <AppText variant="bodyBold" style={styles.value}>
          {text}
        </AppText>
      </View>
      {onChange && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Cambiar carita"
          onPress={onChange}
          style={({ pressed }) => [styles.change, pressed && styles.pressed]}>
          <Text style={[styles.changeText, { color: colors.text }]}>Cambiar</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 18,
    borderWidth: 2,
  },
  face: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  texts: {
    flex: 1,
  },
  value: {
    fontSize: 17,
  },
  change: {
    minHeight: MinTouchSize,
    paddingHorizontal: 14,
    justifyContent: 'center',
    borderRadius: Radius.small,
  },
  changeText: {
    fontFamily: Fonts.bodyExtraBold,
    fontSize: 14,
    textDecorationLine: 'underline',
  },
  pressed: {
    opacity: 0.7,
  },
});
