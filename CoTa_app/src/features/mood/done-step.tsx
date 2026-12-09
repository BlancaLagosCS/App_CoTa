import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AccessibilityInfo, Animated, Easing, Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/app-text';
import { DropIcon } from '@/components/icons';
import { Radius } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

const DONE_MS = 5000;
const DOUBLE_TAP_MS = 350;

type Props = {
  /** Called once: after 5 seconds, or earlier on a double tap anywhere. */
  onFinish: () => void;
  /** The screen content above the reward (header, summary, pet). */
  children: ReactNode;
};

/** Step 3: the thank-you screen. Lasts 5 seconds; a double tap anywhere skips it. */
export function DoneStep({ onFinish, children }: Props) {
  const colors = useTheme();
  const [progress] = useState(() => new Animated.Value(1));
  const [screenReaderOn, setScreenReaderOn] = useState(false);
  const lastTap = useRef(0);
  const finished = useRef(false);
  // Keep the latest onFinish without restarting the 5-second timer when it changes.
  const onFinishRef = useRef(onFinish);
  useEffect(() => {
    onFinishRef.current = onFinish;
  });

  const finish = () => {
    if (finished.current) return;
    finished.current = true;
    onFinishRef.current();
  };

  useEffect(() => {
    const countdown = Animated.timing(progress, {
      toValue: 0,
      duration: DONE_MS,
      easing: Easing.linear,
      useNativeDriver: true,
    });
    countdown.start();
    const timer = setTimeout(finish, DONE_MS);
    return () => {
      countdown.stop();
      clearTimeout(timer);
    };
    // Runs once, when the thank-you screen appears.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // With a screen reader, a "double tap" is how every button is activated,
  // so a single activation is enough to continue.
  useEffect(() => {
    AccessibilityInfo.isScreenReaderEnabled().then(setScreenReaderOn);
    const subscription = AccessibilityInfo.addEventListener('screenReaderChanged', setScreenReaderOn);
    return () => subscription.remove();
  }, []);

  const handlePress = () => {
    const now = Date.now();
    if (screenReaderOn || now - lastTap.current < DOUBLE_TAP_MS) {
      finish();
    } else {
      lastTap.current = now;
    }
  };

  return (
    <Pressable
      style={styles.screen}
      onPress={handlePress}
      accessibilityRole="button"
      accessibilityLabel="Continuar"
      accessibilityHint="Vuelve a la pantalla de inicio">
      {children}
      <View style={styles.reward}>
        <View style={[styles.pill, { backgroundColor: colors.pill }]}>
          <DropIcon size={22} />
          <AppText variant="bodyBold" style={styles.pillText}>
            +1 gotita
          </AppText>
        </View>
        <View style={[styles.track, { backgroundColor: colors.pill }]}>
          <Animated.View
            style={[styles.bar, { backgroundColor: colors.primary, transform: [{ scaleX: progress }] }]}
          />
        </View>
        <AppText variant="caption" muted style={styles.hint}>
          Toca dos veces para continuar
        </AppText>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  reward: {
    alignItems: 'center',
    gap: 16,
    marginTop: 24,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: Radius.round,
  },
  pillText: {
    fontSize: 18,
  },
  track: {
    width: 160,
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
  },
  bar: {
    width: '100%',
    height: '100%',
    // Shrink toward the left edge as the 5 seconds pass.
    transformOrigin: 'left',
  },
  hint: {
    fontSize: 13,
  },
});
