import { Link } from 'expo-router';
import ArrowLeft from 'lucide-react-native/icons/arrow-left';
import CircleCheck from 'lucide-react-native/icons/circle-check';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { AppIcon } from '../src/ui/app-icon';
import { BoardOption } from '../src/ui/board-option';
import { iconInteraction } from '../src/ui/icons';
import { Screen } from '../src/ui/screen';
import { colors } from '../src/ui/theme';

const boardSizes = [4, 5, 6, 7, 8, 10] as const;
const difficulties = [
  { label: 'Easy', color: colors.green },
  { label: 'Medium', color: colors.yellow },
  { label: 'Hard', color: colors.orange },
  { label: 'Expert', color: colors.red },
] as const;
type Difficulty = (typeof difficulties)[number]['label'];

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', minHeight: 64 },
  back: { minWidth: 48, minHeight: 48, justifyContent: 'center' },
  heading: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '700',
    flex: 1,
    textAlign: 'center',
    marginRight: 48,
  },
  section: { color: colors.text, fontSize: 16, fontWeight: '700', marginTop: 16, marginBottom: 16 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 10 },
  difficulties: { gap: 10 },
  difficulty: {
    backgroundColor: colors.surface,
    borderRadius: 10,
    minHeight: 56,
    paddingHorizontal: 15,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  dot: { width: 10, height: 10, borderRadius: 5 },
  difficultyLabel: { color: colors.text, flex: 1, fontSize: 15 },
  circle: { width: 18, height: 18, borderRadius: 9, backgroundColor: '#636b7b' },
  start: {
    minHeight: 58,
    borderRadius: 12,
    backgroundColor: '#454253',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 22,
  },
  startText: { color: '#c4c1ce', fontSize: 16, fontWeight: '700' },
  summary: { color: colors.muted, textAlign: 'center', marginTop: 15, fontSize: 14 },
  note: { color: colors.muted, textAlign: 'center', marginTop: 10, marginBottom: 24, fontSize: 13 },
  pressed: { opacity: iconInteraction.pressedOpacity },
});

export default function NewGameScreen() {
  const [size, setSize] = useState<number>(6);
  const [difficulty, setDifficulty] = useState<Difficulty>('Medium');

  return (
    <Screen>
      <View style={styles.header}>
        <Link href="/" asChild>
          <Pressable
            accessibilityRole="link"
            accessibilityLabel="Back to home"
            style={({ pressed }) => [styles.back, pressed && styles.pressed]}
          >
            <AppIcon icon={ArrowLeft} tone="standard" />
          </Pressable>
        </Link>
        <Text accessibilityRole="header" style={styles.heading}>
          New game
        </Text>
      </View>
      <Text accessibilityRole="header" style={styles.section}>
        Board size
      </Text>
      <View accessibilityRole="radiogroup" accessibilityLabel="Board size" style={styles.grid}>
        {boardSizes.map((option) => (
          <BoardOption
            key={option}
            size={option}
            selected={size === option}
            onSelect={() => setSize(option)}
          />
        ))}
      </View>
      <Text accessibilityRole="header" style={styles.section}>
        Difficulty
      </Text>
      <View
        accessibilityRole="radiogroup"
        accessibilityLabel="Difficulty"
        style={styles.difficulties}
      >
        {difficulties.map((option) => (
          <Pressable
            key={option.label}
            accessibilityRole="radio"
            accessibilityLabel={option.label}
            accessibilityState={{ checked: difficulty === option.label }}
            onPress={() => setDifficulty(option.label)}
            style={({ pressed }) => [styles.difficulty, pressed && styles.pressed]}
          >
            <View style={[styles.dot, { backgroundColor: option.color }]} />
            <Text style={styles.difficultyLabel}>{option.label}</Text>
            {difficulty === option.label ? (
              <AppIcon icon={CircleCheck} tone="selected" />
            ) : (
              <View style={styles.circle} />
            )}
          </Pressable>
        ))}
      </View>
      <View
        accessible
        accessibilityRole="button"
        accessibilityState={{ disabled: true }}
        accessibilityLabel="Start game, coming soon"
        style={styles.start}
      >
        <Text style={styles.startText}>Start game</Text>
      </View>
      <Text accessibilityLiveRegion="polite" style={styles.summary}>
        {size} × {size} · {difficulty}
      </Text>
      <Text style={styles.note}>Puzzles are coming soon.</Text>
    </Screen>
  );
}
