import { useEffect, useState } from 'react';
import { AccessibilityInfo, Animated, StyleSheet, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Fonts, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useAppState } from '@/state/app-state';

const VISIBLE_MS = 3000;
const FADE_MS = 200;

/**
 * Short message at the bottom of the screen, shown for 3 seconds.
 * Lives in the root layout, so it stays visible while the user moves between screens.
 */
export function Toast() {
  const colors = useTheme();
  const insets = useSafeAreaInsets();
  const { toast, hideToast } = useAppState();
  const [opacity] = useState(() => new Animated.Value(0));

  useEffect(() => {
    if (!toast) return;
    AccessibilityInfo.announceForAccessibility(toast.text);
    opacity.setValue(0);
    const animation = Animated.sequence([
      Animated.timing(opacity, { toValue: 1, duration: FADE_MS, useNativeDriver: true }),
      Animated.delay(VISIBLE_MS - 2 * FADE_MS),
      Animated.timing(opacity, { toValue: 0, duration: FADE_MS, useNativeDriver: true }),
    ]);
    animation.start(({ finished }) => {
      if (finished) hideToast();
    });
    return () => animation.stop();
    // Restart only when a new message arrives (toast.id), not when hideToast changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [toast?.id, opacity]);

  if (!toast) return null;

  const translateY = opacity.interpolate({ inputRange: [0, 1], outputRange: [12, 0] });

  return (
    <Animated.View
      pointerEvents="none"
      accessibilityLiveRegion="polite"
      style={[
        styles.toast,
        { backgroundColor: colors.toast, bottom: insets.bottom + Spacing.four, opacity, transform: [{ translateY }] },
      ]}>
      <Text style={[styles.text, { color: colors.onToast }]}>{toast.text}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  toast: {
    position: 'absolute',
    left: 20,
    right: 20,
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: Radius.medium,
    shadowColor: '#2B201B',
    shadowOpacity: 0.25,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  text: {
    fontFamily: Fonts.bodyBold,
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
  },
});
