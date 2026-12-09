import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/app-text';
import { MoodFace } from '@/components/mood-face';
import { useTheme } from '@/hooks/use-theme';
import { MOODS, type MoodScore } from '@/features/mood/data';

type Props = {
  selected: MoodScore | null;
  onPick: (score: MoodScore) => void;
};

/** Step 1: the 5 faces, from the lowest mood (left) to the highest (right). */
export function FacesStep({ selected, onPick }: Props) {
  const colors = useTheme();
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        {MOODS.map((mood) => {
          const isSelected = selected === mood.score;
          return (
            <Pressable
              key={mood.score}
              accessibilityRole="button"
              accessibilityLabel={mood.label}
              accessibilityState={{ selected: isSelected }}
              onPress={() => onPick(mood.score)}
              style={({ pressed }) => [
                styles.face,
                {
                  backgroundColor: colors.moodFaces[mood.score - 1],
                  borderColor: isSelected ? colors.selectedRing : 'transparent',
                },
                pressed && styles.pressed,
              ]}>
              <MoodFace score={mood.score} size={44} />
            </Pressable>
          );
        })}
      </View>
      {/* Only two tiny words for the whole scale: no label under each face. */}
      <View style={styles.scale} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
        <AppText variant="caption" muted>
          Mal
        </AppText>
        <AppText variant="caption" muted>
          Bien
        </AppText>
      </View>
      <AppText muted style={styles.hint}>
        Elige una carita para continuar
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    gap: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  face: {
    width: 58,
    height: 58,
    borderRadius: 29,
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    transform: [{ scale: 0.92 }],
  },
  scale: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
  },
  hint: {
    marginTop: 18,
    textAlign: 'center',
    fontSize: 14,
  },
});
