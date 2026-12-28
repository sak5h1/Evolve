import { KeyboardAvoidingView, Modal, Platform, Pressable, Text, TextInput, View } from 'react-native';
import type { CopyText } from '../data/copy';
import type { Feature } from '../types/assessment';
import type { Palette } from '../theme/palette';
import styles from '../theme/styles';

type Props = {
  visible: boolean; feature: Feature | null; palette: Palette; t: CopyText; title: string; description: string;
  history: string[]; notesDraft: string; setNotesDraft: (value: string) => void; onClose: () => void;
  onSaveNote: () => void; onShare: () => void;
};

export default function FeatureModal({ visible, feature, palette, t, title, description, history, notesDraft, setNotesDraft, onClose, onSaveNote, onShare }: Props) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.modalBackdrop}>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <View style={[styles.modalCard, { backgroundColor: palette.surface, borderColor: palette.border }]}>
            <Text style={[styles.modalTitle, { color: palette.text }]}>{title}</Text>
            {feature === 'notes' ? (
              <TextInput multiline value={notesDraft} onChangeText={setNotesDraft} placeholder={t.notesPlaceholder} placeholderTextColor={palette.placeholder} style={[styles.notesInput, { color: palette.text, backgroundColor: palette.input }]} />
            ) : <Text style={[styles.modalBody, { color: palette.muted }]}>{description}</Text>}
            {feature === 'export' && <Pressable accessibilityRole="button" onPress={onShare} style={styles.modalAction}><Text style={styles.modalActionText}>{t.share}</Text></Pressable>}
            {feature === 'notes' && <Pressable accessibilityRole="button" onPress={onSaveNote} style={styles.modalAction}><Text style={styles.modalActionText}>{t.save}</Text></Pressable>}
            {feature === 'history' && history.map((entry) => <Text key={entry} style={[styles.historyEntry, { color: palette.text }]}>{entry}</Text>)}
            <Pressable accessibilityRole="button" onPress={onClose} style={styles.modalCancel}><Text style={[styles.modalCancelText, { color: palette.muted }]}>{t.cancel}</Text></Pressable>
          </View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
}
