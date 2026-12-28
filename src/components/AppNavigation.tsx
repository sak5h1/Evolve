import { Pressable, Text, View } from 'react-native';
import type { AppDestination } from '../types/assessment';
import type { Palette } from '../theme/palette';
import styles from '../theme/styles';

const DESTINATIONS: { id: AppDestination; icon: string; label: keyof Labels }[] = [
  { id: 'home', icon: '⌂', label: 'home' },
  { id: 'assessment', icon: '✓', label: 'assessment' },
  { id: 'results', icon: '▤', label: 'results' },
  { id: 'roadmap', icon: '↗', label: 'roadmap' },
];

type Labels = {
  home: string;
  assessment: string;
  results: string;
  roadmap: string;
  group: string;
};

type Props = {
  active: AppDestination;
  desktop: boolean;
  labels: Labels;
  palette: Palette;
  onSelect: (destination: AppDestination) => void;
};

export default function AppNavigation({ active, desktop, labels, palette, onSelect }: Props) {
  if (desktop) {
    return (
      <View style={[styles.sidebar, { backgroundColor: palette.surface, borderColor: palette.border }]}>
        <View style={styles.sidebarBrand}>
          <Text style={styles.sidebarMark}>⬡</Text>
          <View>
            <Text style={[styles.sidebarTitle, { color: palette.text }]}>Pharma Evolve</Text>
            <Text style={[styles.sidebarSubtitle, { color: palette.muted }]}>GMP maturity</Text>
          </View>
        </View>
        <Text style={[styles.sidebarGroup, { color: palette.muted }]}>{labels.group}</Text>
        <View style={styles.sidebarItems}>
          {DESTINATIONS.map((destination) => {
            const selected = active === destination.id;
            return (
              <Pressable
                key={destination.id}
                accessibilityRole="button"
                accessibilityState={{ selected }}
                onPress={() => onSelect(destination.id)}
                style={[
                  styles.sidebarItem,
                  { backgroundColor: selected ? palette.selected : 'transparent' },
                ]}
              >
                <Text style={[styles.navigationIcon, { color: selected ? '#08a6c4' : palette.muted }]}>
                  {destination.icon}
                </Text>
                <Text style={[styles.sidebarItemLabel, { color: selected ? palette.text : palette.muted }]}>
                  {labels[destination.label]}
                </Text>
              </Pressable>
            );
          })}
        </View>
        <Text style={[styles.sidebarFooter, { color: palette.muted }]}>FORGE QUANTUM SOLUTION</Text>
      </View>
    );
  }

  return (
    <View style={[styles.bottomNavigation, { backgroundColor: palette.surface, borderTopColor: palette.border }]}>
      {DESTINATIONS.map((destination) => {
        const selected = active === destination.id;
        return (
          <Pressable
            key={destination.id}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            accessibilityLabel={labels[destination.label]}
            onPress={() => onSelect(destination.id)}
            style={styles.bottomNavigationItem}
          >
            <Text style={[styles.bottomNavigationIcon, { color: selected ? '#08a6c4' : palette.muted }]}>
              {destination.icon}
            </Text>
            <Text
              numberOfLines={1}
              style={[
                styles.bottomNavigationLabel,
                { color: selected ? palette.text : palette.muted },
              ]}
            >
              {labels[destination.label]}
            </Text>
            {selected && <View style={styles.bottomNavigationIndicator} />}
          </Pressable>
        );
      })}
    </View>
  );
}
