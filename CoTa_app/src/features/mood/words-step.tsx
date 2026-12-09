import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

import { AppText } from '@/components/app-text';
import { Chip, PrimaryButton, RoundIconButton, SecondaryButton } from '@/components/buttons';
import { FeatherIcon, ScaleIcon } from '@/components/icons';
import { Fonts, MinTouchSize, Radius } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { Mood } from '@/features/mood/data';

type Props = {
  mood: Mood;
  /** Default words plus the user's saved custom words for this face. */
  words: string[];
  selectedWord: string | null;
  onPickWord: (word: string | null) => void;
  onAddWord: (word: string) => void;
  hasReflection: boolean;
  onOpenReflection: () => void;
  onOpenSelfRegulation: () => void;
  onSkip: () => void;
  onSave: () => void;
};

/** Step 2: emotion words, "+ Otra", "¿Reflexionar?", self-regulation (low moods), Saltar / Guardar. */
export function WordsStep({
  mood,
  words,
  selectedWord,
  onPickWord,
  onAddWord,
  hasReflection,
  onOpenReflection,
  onOpenSelfRegulation,
  onSkip,
  onSave,
}: Props) {
  const colors = useTheme();
  const [adding, setAdding] = useState(false);
  const [draft, setDraft] = useState('');

  const submitDraft = () => {
    const word = draft.trim();
    if (word) onAddWord(word);
    setDraft('');
    setAdding(false);
  };

  return (
    <View style={styles.container}>
      <View style={styles.chips}>
        {words.map((word) => {
          const selected = word === selectedWord;
          return (
            <Chip key={word} label={word} selected={selected} onPress={() => onPickWord(selected ? null : word)} />
          );
        })}
        {!adding && <Chip label="+ Otra" dashed accessibilityLabel="Agregar otra palabra" onPress={() => setAdding(true)} />}
      </View>

      {adding && (
        <View style={styles.addRow}>
          <TextInput
            autoFocus
            value={draft}
            onChangeText={setDraft}
            onSubmitEditing={submitDraft}
            returnKeyType="done"
            maxLength={100}
            placeholder="Escribe tu palabra"
            placeholderTextColor={colors.textMuted}
            accessibilityLabel="Nueva palabra"
            style={[styles.input, { borderColor: colors.chipBorder, backgroundColor: colors.card, color: colors.text }]}
          />
          <PrimaryButton label="Agregar" onPress={submitDraft} style={styles.addButton} />
        </View>
      )}

      <View style={styles.optionRow}>
        <View style={styles.optionTexts}>
          <AppText variant="heading">¿Reflexionar?</AppText>
          {hasReflection && (
            <AppText variant="caption" muted>
              Reflexión guardada
            </AppText>
          )}
        </View>
        <RoundIconButton accessibilityLabel="Escribir una reflexión" onPress={onOpenReflection}>
          <FeatherIcon color={colors.text} />
        </RoundIconButton>
      </View>

      {mood.isLow && (
        <View style={styles.optionRow}>
          <AppText variant="heading" style={styles.optionTexts}>
            ¿Un ejercicio de autorregulación?
          </AppText>
          <RoundIconButton accessibilityLabel="Ir al ejercicio de autorregulación" onPress={onOpenSelfRegulation}>
            <ScaleIcon color={colors.text} />
          </RoundIconButton>
        </View>
      )}

      <View style={styles.actions}>
        <SecondaryButton label="Saltar" onPress={onSkip} style={styles.skip} />
        <PrimaryButton label="Guardar" onPress={onSave} style={styles.save} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    gap: 14,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 6,
  },
  addRow: {
    flexDirection: 'row',
    gap: 8,
  },
  input: {
    flex: 1,
    minHeight: MinTouchSize,
    paddingHorizontal: 14,
    borderRadius: 14,
    borderWidth: 2,
    fontFamily: Fonts.body,
    fontSize: 15,
  },
  addButton: {
    minHeight: MinTouchSize,
    borderRadius: 14,
    paddingHorizontal: 16,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    paddingHorizontal: 4,
  },
  optionTexts: {
    flex: 1,
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 2,
  },
  skip: {
    flex: 1,
  },
  save: {
    flex: 2,
    borderRadius: Radius.medium,
  },
});
