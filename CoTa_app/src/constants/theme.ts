/**
 * CoTa design tokens: colors (light and dark), fonts and spacing.
 *
 * Light mode: cream and latte pastels. Dark mode: only the background goes dark (espresso),
 * and the elements use earth tones for contrast.
 */

export type ThemeColors = {
  background: string;
  text: string;
  textMuted: string;
  card: string;
  cardBorder: string;
  sheet: string;
  backdrop: string;
  bubble: string;
  bubbleBorder: string;
  bubbleText: string;
  primary: string;
  onPrimary: string;
  chip: string;
  chipBorder: string;
  chipSelected: string;
  onChipSelected: string;
  pill: string;
  bean: string;
  selectedRing: string;
  toast: string;
  onToast: string;
  /** Background of each mood face, from score 1 (lowest) to 5 (highest). */
  moodFaces: [string, string, string, string, string];
};

export const Colors: Record<'light' | 'dark', ThemeColors> = {
  light: {
    background: '#FBF3E8',
    text: '#4A3428',
    textMuted: '#6E5444',
    card: '#FFFFFF',
    cardBorder: '#E6D3BF',
    sheet: '#FBF3E8',
    backdrop: 'rgba(43, 32, 27, 0.5)',
    bubble: '#FFFFFF',
    bubbleBorder: '#5B4033',
    bubbleText: '#4A3428',
    primary: '#6B4A3A',
    onPrimary: '#FFF8EF',
    chip: '#FFFFFF',
    chipBorder: '#DCC6AF',
    chipSelected: '#6B4A3A',
    onChipSelected: '#FFF8EF',
    pill: '#F3E3CF',
    bean: '#6B4A3A',
    selectedRing: '#6B4A3A',
    toast: '#4A3428',
    onToast: '#FFF8EF',
    moodFaces: ['#C9C3E6', '#BFD7EC', '#EADFC8', '#F7CBB7', '#F6DD8F'],
  },
  dark: {
    background: '#2B201B',
    text: '#F6EBDD',
    textMuted: '#CDB8A4',
    card: '#3A2C25',
    cardBorder: '#5A463B',
    sheet: '#33261F',
    backdrop: 'rgba(15, 10, 8, 0.6)',
    bubble: '#EAD7C3',
    bubbleBorder: '#EAD7C3',
    bubbleText: '#3A2A21',
    primary: '#D9A07E',
    onPrimary: '#2B201B',
    chip: '#3A2C25',
    chipBorder: '#6B5446',
    chipSelected: '#D9A07E',
    onChipSelected: '#2B201B',
    pill: '#3A2C25',
    bean: '#EAD7C3',
    selectedRing: '#F6EBDD',
    toast: '#EAD7C3',
    onToast: '#2B201B',
    moodFaces: ['#A898B5', '#8FAFC4', '#CDB89A', '#D9A07E', '#E3C27A'],
  },
};

/** Colors inside the drawings (pet, faces, drop). They stay the same in light and dark mode. */
export const Illustration = {
  ink: '#4A3428',
  outline: '#5B4033',
  ceramic: '#FFFDF8',
  rim: '#F3E6D6',
  saucer: '#F1E4D3',
  stripe: '#F4C7B5',
  blush: '#F4B9A8',
  steam: '#C9AE95',
  tear: '#7FB6DE',
  water: '#9FC9E8',
} as const;

/**
 * Font family names, as loaded in src/app/_layout.tsx.
 * On Android, custom fonts ignore `fontWeight`, so each weight is its own family.
 */
export const Fonts = {
  title: 'Fredoka_500Medium',
  titleBold: 'Fredoka_600SemiBold',
  body: 'Nunito_400Regular',
  bodyBold: 'Nunito_700Bold',
  bodyExtraBold: 'Nunito_800ExtraBold',
} as const;

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const Radius = {
  small: 12,
  medium: 16,
  large: 22,
  round: 999,
} as const;

/** Minimum size of anything the user can tap (accessibility guideline). */
export const MinTouchSize = 44;
