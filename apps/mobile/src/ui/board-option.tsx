import CircleCheck from 'lucide-react-native/icons/circle-check';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { AppIcon } from './app-icon';
import { iconInteraction } from './icons';
import { colors } from './theme';

const styles = StyleSheet.create({
  option: {
    width: '31.5%',
    minHeight: 112,
    padding: 9,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
  },
  selected: { backgroundColor: '#34314c', borderColor: colors.purple },
  grid: { width: 52, height: 52, flexDirection: 'row', flexWrap: 'wrap' },
  cell: { backgroundColor: '#626a79', borderWidth: 0.5, borderColor: colors.surface },
  selectedCell: { backgroundColor: colors.purple },
  label: { color: colors.text, fontSize: 15, fontWeight: '700' },
  check: { position: 'absolute', top: 5, right: 5 },
  pressed: { opacity: iconInteraction.pressedOpacity },
});

interface BoardOptionProps {
  readonly size: number;
  readonly selected: boolean;
  readonly onSelect: () => void;
}

export function BoardOption({ size, selected, onSelect }: BoardOptionProps) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityLabel={`${size} by ${size}`}
      accessibilityState={{ checked: selected }}
      onPress={onSelect}
      style={({ pressed }) => [
        styles.option,
        selected && styles.selected,
        pressed && styles.pressed,
      ]}
    >
      <View accessible={false} importantForAccessibility="no-hide-descendants" style={styles.grid}>
        {Array.from({ length: size * size }, (_, index) => (
          <View
            key={index}
            style={[
              styles.cell,
              { width: 52 / size, height: 52 / size },
              selected && styles.selectedCell,
            ]}
          />
        ))}
      </View>
      <Text style={styles.label}>
        {size} × {size}
      </Text>
      {selected && <AppIcon icon={CircleCheck} tone="selected" size="small" style={styles.check} />}
    </Pressable>
  );
}
