/** Small line icons. They are decorative: the button that holds them carries the label. */
import Svg, { Path } from 'react-native-svg';

import { Illustration } from '@/constants/theme';

type IconProps = { size?: number; color: string };

/** A water drop: the "gotitas" currency of the starter cup. */
export function DropIcon({ size = 16 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        d="M12 3 C12 3 5 11 5 15 a7 7 0 0 0 14 0 C19 11 12 3 12 3 Z"
        fill={Illustration.water}
        stroke={Illustration.ink}
        strokeWidth={1.8}
      />
    </Svg>
  );
}

/** A feather (quill): opens the "Reflexionar" sheet. */
export function FeatherIcon({ size = 22, color }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <Path d="M12.67 19a2 2 0 0 0 1.416-.588l6.154-6.172a6 6 0 0 0-8.49-8.49L5.586 9.914A2 2 0 0 0 5 11.328V18a1 1 0 0 0 1 1z" />
      <Path d="M16 8 2 22" />
      <Path d="M17.5 15H9" />
    </Svg>
  );
}

/** A balance scale: opens the self-regulation exercises. */
export function ScaleIcon({ size = 22, color }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <Path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
      <Path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
      <Path d="M7 21h10" />
      <Path d="M12 3v18" />
      <Path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" />
    </Svg>
  );
}
