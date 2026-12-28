import type { ReactNode } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import type { Palette } from '../theme/palette';
import styles from '../theme/styles';

export function SectionCard({
  palette,
  title,
  children,
}: {
  palette: Palette;
  title: string;
  children: ReactNode;
}) {
  return (
    <View style={[styles.sectionCard, { backgroundColor: palette.surface, borderColor: palette.border }]}>
      <Text style={[styles.sectionTitle, { color: palette.text }]}>{title}</Text>
      {children}
    </View>
  );
}
export function AssessmentCard({
  palette,
  selected,
  title,
  subtitle,
  description,
  count,
  duration,
  onPress,
}: {
  palette: Palette;
  selected: boolean;
  title: string;
  subtitle: string;
  description: string;
  count: string;
  duration: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={[
        styles.assessmentCard,
        {
          backgroundColor: selected ? palette.selected : palette.surfaceRaised,
          borderColor: selected ? '#05a9c9' : 'transparent',
        },
      ]}
    >
      <View style={styles.assessmentHeading}>
        <View style={[styles.assessmentIcon, { backgroundColor: selected ? '#078db3' : '#64758d' }]}>
          <Text style={styles.assessmentIconText}>{selected ? '⌁' : '▢'}</Text>
        </View>
        <View style={styles.assessmentTitleBlock}>
          <Text numberOfLines={1} style={[styles.assessmentTitle, { color: palette.text }]}>{title}</Text>
          <Text numberOfLines={1} style={[styles.assessmentSubtitle, { color: palette.muted }]}>{subtitle}</Text>
        </View>
      </View>
      <Text numberOfLines={3} style={[styles.assessmentDescription, { color: palette.muted }]}>{description}</Text>
      <View style={styles.badgeRow}>
        <Text style={styles.questionBadge}>{count}</Text>
        <Text style={styles.durationBadge}>{duration}</Text>
      </View>
    </Pressable>
  );
}

export function Field({
  palette,
  label,
  placeholder,
  value,
  onChangeText,
}: {
  palette: Palette;
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (value: string) => void;
}) {
  return (
    <View style={styles.field}>
      <Text style={[styles.fieldLabel, { color: palette.muted }]}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={palette.placeholder}
        style={[styles.fieldInput, { color: palette.text, backgroundColor: palette.input }]}
        accessibilityLabel={label}
        returnKeyType="done"
      />
    </View>
  );
}

export function DemoButton({
  palette,
  icon,
  title,
  detail,
  color,
  onPress,
}: {
  palette: Palette;
  icon: string;
  title: string;
  detail: string;
  color: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={[styles.demoButton, { backgroundColor: palette.surface, borderColor: palette.border }]}
    >
      <Text style={[styles.demoTitle, { color }]}>{icon}  {title}</Text>
      <Text numberOfLines={1} style={[styles.demoDetail, { color: palette.muted }]}>{detail}</Text>
    </Pressable>
  );
}
