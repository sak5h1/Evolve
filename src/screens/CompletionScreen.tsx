import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, Text, View } from 'react-native';
import type { CopyText } from '../data/copy';
import type { Palette } from '../theme/palette';
import styles from '../theme/styles';

type Props = { palette: Palette; t: CopyText; onViewResults: () => void; onHome: () => void };

export default function CompletionScreen({ palette, t, onViewResults, onHome }: Props) {
  return (
    <View style={styles.centerScreen}>
      <View style={[styles.completionCard, { backgroundColor: palette.surface, borderColor: palette.border }]}>
        <Text style={styles.completionIcon}>✓</Text>
        <Text style={[styles.completionTitle, { color: palette.text }]}>{t.previewComplete}</Text>
        <Text style={[styles.completionDescription, { color: palette.muted }]}>{t.previewCompleteBody}</Text>
        <Pressable accessibilityRole="button" onPress={onViewResults} style={styles.primaryButton}>
          <LinearGradient colors={['#079bb6', '#397bf2']} style={styles.primaryGradient}>
            <Text style={styles.primaryButtonText}>View Results  ›</Text>
          </LinearGradient>
        </Pressable>
        <Pressable accessibilityRole="button" onPress={onHome} style={styles.modalCancel}>
          <Text style={[styles.modalCancelText, { color: palette.muted }]}>{t.done}</Text>
        </Pressable>
      </View>
    </View>
  );
}
