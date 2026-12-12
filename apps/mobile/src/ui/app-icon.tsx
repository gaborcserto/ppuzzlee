import type { LucideIcon } from 'lucide-react-native';
import type { StyleProp, ViewStyle } from 'react-native';

import { iconColors, iconSize, iconStrokeWidth } from './icons';

interface AppIconProps {
  readonly icon: LucideIcon;
  readonly tone: keyof typeof iconColors.dark;
  readonly size?: keyof typeof iconSize;
  readonly theme?: keyof typeof iconColors;
  readonly style?: StyleProp<ViewStyle>;
}

export function AppIcon({
  icon: Icon,
  tone,
  size = 'medium',
  theme = 'dark',
  style,
}: AppIconProps) {
  return (
    <Icon
      accessible={false}
      size={iconSize[size]}
      strokeWidth={iconStrokeWidth}
      color={iconColors[theme][tone]}
      style={style}
    />
  );
}
