/**
 * Home screen. TEMPORARY placeholder until we design the real home:
 * it only shows the pet and a button to open the mood check-in.
 */
import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppHeader } from '@/components/app-header';
import { AppText } from '@/components/app-text';
import { BackgroundBeans } from '@/components/background-beans';
import { PrimaryButton } from '@/components/buttons';
import { PetWithBubble } from '@/components/pet-with-bubble';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function HomeScreen() {
  const colors = useTheme();
  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: colors.background }]}>
      <BackgroundBeans />
      <AppHeader />
      <View style={styles.content}>
        <PetWithBubble text="¡Hola de nuevo!" petWidth={200} />
        <AppText muted style={styles.note}>
          Aquí irá la pantalla de inicio.
        </AppText>
        <PrimaryButton label="Hacer check-in" onPress={() => router.push('/mood-check-in')} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.three,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.four,
    paddingBottom: Spacing.five,
  },
  note: {
    textAlign: 'center',
  },
});
