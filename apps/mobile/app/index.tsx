import { Link } from 'expo-router';
import CalendarDays from 'lucide-react-native/icons/calendar-days';
import ChartNoAxesColumn from 'lucide-react-native/icons/chart-no-axes-column';
import CirclePlay from 'lucide-react-native/icons/circle-play';
import House from 'lucide-react-native/icons/house';
import InfinityIcon from 'lucide-react-native/icons/infinity';
import Trophy from 'lucide-react-native/icons/trophy';
import UserRound from 'lucide-react-native/icons/user-round';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { AppIcon } from '../src/ui/app-icon';
import { PuzzleMark } from '../src/ui/puzzle-mark';
import { iconInteraction } from '../src/ui/icons';
import { Screen } from '../src/ui/screen';
import { colors } from '../src/ui/theme';

const styles = StyleSheet.create({
  top: { minHeight: 55 },
  header: { alignItems: 'center', paddingTop: 16, paddingBottom: 36 },
  title: { color: colors.text, fontSize: 30, fontWeight: '700', marginTop: 17 },
  tagline: { color: colors.muted, fontSize: 15, marginTop: 8 },
  play: {
    minHeight: 64,
    borderRadius: 14,
    backgroundColor: colors.purple,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
  },
  playText: { color: '#171425', fontSize: 18, fontWeight: '700' },
  cards: { gap: 12, marginTop: 18 },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 14,
    minHeight: 82,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    gap: 14,
  },
  cardContent: { flex: 1, gap: 5 },
  cardTitle: { color: colors.text, fontSize: 16, fontWeight: '700' },
  cardDetail: { color: colors.muted, fontSize: 13 },
  row: { flexDirection: 'row', gap: 10 },
  smallCard: {
    flex: 1,
    minHeight: 98,
    backgroundColor: colors.surface,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  smallText: { color: colors.text, fontSize: 14 },
  coming: { color: colors.subdued, fontSize: 12 },
  footer: {
    marginTop: 24,
    paddingTop: 20,
    paddingBottom: 18,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderColor: '#555965',
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  footerItem: { alignItems: 'center', gap: 5, minWidth: 70 },
  footerLabel: { color: colors.muted, fontSize: 12 },
  activeLabel: { color: colors.purple },
  pressed: { opacity: iconInteraction.pressedOpacity },
});

export default function HomeScreen() {
  return (
    <Screen>
      <View style={styles.top} />
      <View style={styles.header}>
        <PuzzleMark />
        <Text accessibilityRole="header" style={styles.title}>
          ppuzzlee
        </Text>
        <Text style={styles.tagline}>Make every piece fit.</Text>
      </View>
      <Link href="/new-game" asChild>
        <Pressable
          accessibilityRole="link"
          accessibilityLabel="Play"
          style={({ pressed }) => [styles.play, pressed && styles.pressed]}
        >
          <AppIcon icon={CirclePlay} tone="onAccent" />
          <Text style={styles.playText}>Play</Text>
        </Pressable>
      </Link>
      <View style={styles.cards}>
        <View style={styles.card}>
          <AppIcon icon={CalendarDays} tone="challenge" size="large" />
          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>Daily Challenge</Text>
            <Text style={styles.cardDetail}>A new puzzle every day</Text>
          </View>
          <Text style={styles.coming}>Soon</Text>
        </View>
        <View style={styles.card}>
          <AppIcon icon={InfinityIcon} tone="endless" size="large" />
          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>Endless</Text>
            <Text style={styles.cardDetail}>Unlimited puzzles</Text>
          </View>
          <Text style={styles.coming}>Soon</Text>
        </View>
        <View style={styles.row}>
          <View style={styles.smallCard}>
            <AppIcon icon={Trophy} tone="achievement" size="large" />
            <Text style={styles.smallText}>Achievements</Text>
            <Text style={styles.coming}>Coming soon</Text>
          </View>
          <View style={styles.smallCard}>
            <AppIcon icon={ChartNoAxesColumn} tone="selected" size="large" />
            <Text style={styles.smallText}>Statistics</Text>
            <Text style={styles.coming}>Coming soon</Text>
          </View>
        </View>
      </View>
      <View style={styles.footer}>
        <View accessibilityLabel="Home, current page" style={styles.footerItem}>
          <AppIcon icon={House} tone="selected" />
          <Text style={[styles.footerLabel, styles.activeLabel]}>Home</Text>
        </View>
        <View style={styles.footerItem}>
          <AppIcon icon={Trophy} tone="inactive" />
          <Text style={styles.footerLabel}>Records</Text>
          <Text style={styles.coming}>Soon</Text>
        </View>
        <View style={styles.footerItem}>
          <AppIcon icon={UserRound} tone="inactive" />
          <Text style={styles.footerLabel}>Profile</Text>
          <Text style={styles.coming}>Soon</Text>
        </View>
      </View>
    </Screen>
  );
}
