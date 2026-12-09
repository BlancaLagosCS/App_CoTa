import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/app-text';
import { DropIcon } from '@/components/icons';
import { Radius } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useAppState } from '@/state/app-state';

/** Top bar: the CoTa name and the user's points. */
export function AppHeader() {
  const colors = useTheme();
  const { points } = useAppState();
  return (
    <View style={styles.header}>
      <AppText variant="title" accessibilityRole="header">
        CoTa
      </AppText>
      <View
        accessible
        accessibilityLabel={`${points} gotitas`}
        style={[styles.points, { backgroundColor: colors.pill }]}>
        <DropIcon size={16} />
        <AppText variant="label">{points} gotitas</AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  points: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: Radius.round,
  },
});
