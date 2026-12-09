import { View } from 'react-native';
import Svg, { Ellipse, Path } from 'react-native-svg';

import { Illustration as C } from '@/constants/theme';

export type PetExpression = 'calm' | 'happy';

type Props = {
  width: number;
  expression?: PetExpression;
};

/**
 * The starter pet: a plain ceramic cup with a friendly face.
 * Placeholder art drawn in code, to be replaced by the final illustrations.
 */
export function PetCup({ width, expression = 'calm' }: Props) {
  const height = (width * 180) / 220;
  return (
    <View accessible accessibilityRole="image" accessibilityLabel="Tu taza CoTa">
      <Svg width={width} height={height} viewBox="0 0 220 180">
        {/* Steam */}
        <Path
          d="M88 40 q-8 -9 0 -18 q8 -9 0 -18 M110 36 q-8 -9 0 -18 q8 -9 0 -18 M132 40 q-8 -9 0 -18 q8 -9 0 -18"
          fill="none"
          stroke={C.steam}
          strokeWidth={4}
          strokeLinecap="round"
        />
        {/* Saucer, handle, body, stripe, rim */}
        <Ellipse cx={110} cy={160} rx={92} ry={14} fill={C.saucer} stroke={C.outline} strokeWidth={4} />
        <Path d="M174 82 Q206 80 203 104 Q200 127 168 122" fill="none" stroke={C.outline} strokeWidth={4} strokeLinecap="round" />
        <Path
          d="M40 62 L180 62 L168 130 Q164 151 140 152 L80 152 Q56 151 52 130 Z"
          fill={C.ceramic}
          stroke={C.outline}
          strokeWidth={4}
          strokeLinejoin="round"
        />
        <Path d="M47 96 L173 96" stroke={C.stripe} strokeWidth={7} strokeLinecap="round" />
        <Ellipse cx={110} cy={62} rx={70} ry={12} fill={C.rim} stroke={C.outline} strokeWidth={4} />

        {/* Face */}
        {expression === 'happy' ? (
          <>
            <Path d="M86 116 Q92 108 98 116 M122 116 Q128 108 134 116" fill="none" stroke={C.ink} strokeWidth={3.5} strokeLinecap="round" />
            <Path d="M100 125 Q110 138 120 125 Z" fill={C.ink} stroke={C.ink} strokeWidth={3} strokeLinejoin="round" />
          </>
        ) : (
          <>
            <Ellipse cx={92} cy={114} rx={4.5} ry={5.5} fill={C.ink} />
            <Ellipse cx={128} cy={114} rx={4.5} ry={5.5} fill={C.ink} />
            <Path d="M101 126 Q110 135 119 126" fill="none" stroke={C.ink} strokeWidth={3.5} strokeLinecap="round" />
          </>
        )}
        <Ellipse cx={79} cy={126} rx={9} ry={5} fill={C.blush} />
        <Ellipse cx={141} cy={126} rx={9} ry={5} fill={C.blush} />
      </Svg>
    </View>
  );
}
