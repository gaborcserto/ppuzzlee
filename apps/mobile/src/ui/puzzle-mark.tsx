import { StyleSheet, View } from 'react-native';

import { colors } from './theme';

const tiles = [
  { x: 0, y: 0, color: colors.purple },
  { x: 1, y: 0, color: colors.purple },
  { x: 1, y: 1, color: colors.purple },
  { x: 2, y: 1, color: colors.green },
  { x: 3, y: 1, color: colors.green },
  { x: 2, y: 2, color: colors.green },
  { x: 3, y: 2, color: colors.green },
  { x: 0, y: 2, color: colors.yellow },
  { x: 0, y: 3, color: colors.yellow },
  { x: 1, y: 3, color: colors.yellow },
] as const;

const styles = StyleSheet.create({
  mark: { width: 84, height: 84, position: 'relative' },
  tile: { position: 'absolute', width: 19, height: 19, borderRadius: 3 },
});

export function PuzzleMark() {
  return (
    <View accessible={false} importantForAccessibility="no-hide-descendants" style={styles.mark}>
      {tiles.map((tile) => (
        <View
          key={`${tile.x}-${tile.y}`}
          style={[
            styles.tile,
            { left: tile.x * 21, top: tile.y * 21, backgroundColor: tile.color },
          ]}
        />
      ))}
    </View>
  );
}
