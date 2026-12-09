import type { ReactNode } from 'react';
import Svg, { Circle, G, Path } from 'react-native-svg';

import { Illustration as C } from '@/constants/theme';
import type { MoodScore } from '@/features/mood/data';

type Props = {
  score: MoodScore;
  size: number;
};

/** The drawing of one mood face, from 1 (crying / angst) to 5 (excited). Decorative only. */
export function MoodFace({ score, size }: Props) {
  return (
    <Svg width={size} height={size} viewBox="0 0 48 48">
      <G fill="none" stroke={C.ink} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
        {FACES[score]}
      </G>
    </Svg>
  );
}

const DotEyes = () => (
  <>
    <Circle cx={17} cy={21} r={2.2} fill={C.ink} stroke="none" />
    <Circle cx={31} cy={21} r={2.2} fill={C.ink} stroke="none" />
  </>
);

const FACES: Record<MoodScore, ReactNode> = {
  // Crying / angst: worried brows, squeezed eyes, wavy mouth, a tear.
  1: (
    <>
      <Path d="M13 15 L20 12 M35 15 L28 12" />
      <Path d="M14 22 Q17 19 20 22 M28 22 Q31 19 34 22" />
      <Path d="M16 34 Q19 31 22 34 Q25 37 28 34 Q31 31 33 34" />
      <Path d="M14 25 Q11.5 29.5 14 31 Q16.5 29.5 14 25 Z" fill={C.tear} stroke="none" />
    </>
  ),
  // Sad
  2: (
    <>
      <DotEyes />
      <Path d="M17 34 Q24 28 31 34" />
    </>
  ),
  // Neutral
  3: (
    <>
      <DotEyes />
      <Path d="M17 32 L31 32" />
    </>
  ),
  // Happy
  4: (
    <>
      <DotEyes />
      <Path d="M16 29 Q24 37 32 29" />
    </>
  ),
  // Excited: happy closed eyes, open smile, a sparkle.
  5: (
    <>
      <Path d="M14 22 Q17 17 20 22 M28 22 Q31 17 34 22" />
      <Path d="M15 28 Q24 41 33 28 Z" fill={C.ink} />
      <Path d="M40 7 L40 13 M37 10 L43 10" strokeWidth={2} />
    </>
  ),
};
