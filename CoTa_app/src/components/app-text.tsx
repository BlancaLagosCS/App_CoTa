import { StyleSheet, Text, type TextProps } from 'react-native';

import { Fonts } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type Variant = 'title' | 'heading' | 'body' | 'bodyBold' | 'label' | 'caption';

export type AppTextProps = TextProps & {
  variant?: Variant;
  /** Use the softer secondary text color. */
  muted?: boolean;
};

/** Text with CoTa's fonts and theme colors. */
export function AppText({ variant = 'body', muted = false, style, ...rest }: AppTextProps) {
  const colors = useTheme();
  return (
    <Text
      style={[styles[variant], { color: muted ? colors.textMuted : colors.text }, style]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  title: { fontFamily: Fonts.titleBold, fontSize: 24, lineHeight: 30 },
  heading: { fontFamily: Fonts.title, fontSize: 18, lineHeight: 24 },
  body: { fontFamily: Fonts.body, fontSize: 15, lineHeight: 21 },
  bodyBold: { fontFamily: Fonts.bodyExtraBold, fontSize: 16, lineHeight: 22 },
  label: { fontFamily: Fonts.bodyBold, fontSize: 14, lineHeight: 19 },
  caption: { fontFamily: Fonts.bodyBold, fontSize: 12, lineHeight: 16 },
});
