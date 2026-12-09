import { StyleSheet, View } from 'react-native';
import Svg, { Ellipse, Path } from 'react-native-svg';

import { useTheme } from '@/hooks/use-theme';

/** Two faint coffee beans in the corners: the subtle cafetería touch. Decorative only. */
export function BackgroundBeans() {
  const colors = useTheme();
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill} importantForAccessibility="no-hide-descendants">
      <Bean color={colors.bean} cut={colors.background} size={96} rotate={30} style={styles.topRight} />
      <Bean color={colors.bean} cut={colors.background} size={110} rotate={-25} style={styles.bottomLeft} />
    </View>
  );
}

type BeanProps = {
  color: string;
  cut: string;
  size: number;
  rotate: number;
  style: object;
};

function Bean({ color, cut, size, rotate, style }: BeanProps) {
  const curve = rotate > 0 ? 'M9 4.5 Q15 12 9.5 19.5' : 'M14 4.5 Q9 12 14.5 19.5';
  return (
    <View style={[styles.bean, style]}>
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Ellipse cx={12} cy={12} rx={7} ry={10} rotation={rotate} origin="12, 12" fill={color} />
        <Path d={curve} fill="none" stroke={cut} strokeWidth={1.4} strokeLinecap="round" />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  bean: {
    position: 'absolute',
    opacity: 0.09,
  },
  topRight: {
    top: 140,
    right: -22,
  },
  bottomLeft: {
    bottom: 90,
    left: -26,
  },
});
