import { colors } from './theme';

export const iconSize = {
  small: 18,
  medium: 22,
  large: 24,
} as const;

export const iconStrokeWidth = 2;

export const iconColors = {
  dark: {
    standard: colors.text,
    selected: colors.purple,
    inactive: colors.subdued,
    onAccent: '#171425',
    achievement: colors.yellow,
    challenge: colors.yellow,
    endless: colors.green,
  },
  light: {
    standard: '#24222c',
    selected: '#5140a5',
    inactive: '#626473',
    onAccent: '#171425',
    achievement: '#795700',
    challenge: '#795700',
    endless: '#376b20',
  },
} as const;

export const iconInteraction = {
  pressedOpacity: 0.8,
} as const;
