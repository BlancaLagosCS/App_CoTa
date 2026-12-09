/**
 * Mood check-in: pick a face -> describe it -> thank-you screen (+1 gotita).
 *
 * The user can't leave until a face is picked: swipe-back is disabled in the layout,
 * and usePreventRemove blocks the Android back button.
 *
 * TEMPORARY (Part 1): nothing is saved yet. Part 2 sends the entry to the backend,
 * Part 3 opens this screen automatically (1 hour after the last answer).
 */
import { router, usePreventRemove } from 'expo-router';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppHeader } from '@/components/app-header';
import { BackgroundBeans } from '@/components/background-beans';
import { PetWithBubble } from '@/components/pet-with-bubble';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { getMood, type MoodScore } from '@/features/mood/data';
import { DoneStep } from '@/features/mood/done-step';
import { FacesStep } from '@/features/mood/faces-step';
import { MoodSummary } from '@/features/mood/mood-summary';
import { ReflectionSheet } from '@/features/mood/reflection-sheet';
import { rewardMessage } from '@/features/mood/time-blocks';
import { WordsStep } from '@/features/mood/words-step';
import { useAppState } from '@/state/app-state';

type Step = 'faces' | 'words' | 'done';

export default function MoodCheckInScreen() {
  const colors = useTheme();
  const { addPoints, showToast, customWords, addCustomWord } = useAppState();

  const [step, setStep] = useState<Step>('faces');
  const [score, setScore] = useState<MoodScore | null>(null);
  const [word, setWord] = useState<string | null>(null);
  const [reflection, setReflection] = useState('');
  const [reflectionOpen, setReflectionOpen] = useState(false);
  const [finished, setFinished] = useState(false);

  const mood = score ? getMood(score) : null;

  // Block leaving (Android back button) until the check-in is finished.
  // On the words step, "back" returns to the faces instead.
  usePreventRemove(!finished, () => {
    if (step === 'words') setStep('faces');
  });

  // Leave only after `finished` is true, so usePreventRemove has already let go.
  useEffect(() => {
    if (!finished) return;
    if (router.canGoBack()) router.back();
    else router.replace('/');
  }, [finished]);

  const pickMood = (newScore: MoodScore) => {
    if (newScore !== score) setWord(null);
    setScore(newScore);
    setStep('words');
  };

  const wordsFor = (moodScore: MoodScore) => [...getMood(moodScore).words, ...(customWords[moodScore] ?? [])];

  const addWord = (newWord: string) => {
    if (!score) return;
    // If the word is already in the list (ignoring upper/lower case), just select it.
    const existing = wordsFor(score).find((w) => w.toLowerCase() === newWord.toLowerCase());
    if (!existing) addCustomWord(score, newWord);
    setWord(existing ?? newWord);
  };

  const complete = (keepWord: boolean) => {
    if (!keepWord) setWord(null);
    addPoints(1);
    showToast(rewardMessage(new Date()));
    setStep('done');
  };

  const content = (() => {
    if (step === 'faces' || !mood) {
      return (
        <View style={styles.centered}>
          <PetWithBubble text="¿Cómo te sientes?" petWidth={230} />
          <View style={styles.facesSpacing}>
            <FacesStep selected={score} onPick={pickMood} />
          </View>
        </View>
      );
    }

    if (step === 'words') {
      return (
        <>
          <MoodSummary mood={mood} text={word ?? mood.label} onChange={() => setStep('faces')} />
          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.wordsContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}>
            <PetWithBubble text="¿Qué palabra lo describe?" petWidth={96} compact />
            <WordsStep
              mood={mood}
              words={wordsFor(mood.score)}
              selectedWord={word}
              onPickWord={setWord}
              onAddWord={addWord}
              hasReflection={reflection !== ''}
              onOpenReflection={() => setReflectionOpen(true)}
              onOpenSelfRegulation={() => showToast('Los ejercicios de autorregulación llegarán pronto.')}
              onSkip={() => complete(false)}
              onSave={() => complete(true)}
            />
          </ScrollView>
        </>
      );
    }

    return (
      <DoneStep onFinish={() => setFinished(true)}>
        <AppHeader />
        <View style={styles.summarySpacing}>
          <MoodSummary mood={mood} text={word ?? mood.label} />
        </View>
        <View style={styles.donePet}>
          <PetWithBubble text="¡Gracias por contarme!" petWidth={170} expression="happy" />
        </View>
      </DoneStep>
    );
  })();

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: colors.background }]}>
      <BackgroundBeans />
      {step !== 'done' && <AppHeader />}
      {step === 'words' && <View style={styles.summaryGap} />}
      {content}
      <ReflectionSheet
        visible={reflectionOpen}
        initialText={reflection}
        onCancel={() => setReflectionOpen(false)}
        onSave={(text) => {
          setReflection(text);
          setReflectionOpen(false);
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.three,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: Spacing.five,
  },
  facesSpacing: {
    width: '100%',
    marginTop: 30,
  },
  summaryGap: {
    height: Spacing.two,
  },
  summarySpacing: {
    marginTop: Spacing.two,
  },
  scroll: {
    flex: 1,
  },
  wordsContent: {
    alignItems: 'center',
    gap: 14,
    paddingTop: 12,
    paddingBottom: Spacing.five,
  },
  donePet: {
    alignItems: 'center',
    marginTop: Spacing.five,
  },
});
