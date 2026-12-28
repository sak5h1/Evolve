import { useState } from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, ScrollView, Text, TextInput, useWindowDimensions, View } from 'react-native';
import { COPY, type CopyText } from '../data/copy';
import { LEVELS, LEVEL_COLORS, MATURITY_OPTIONS, QUESTIONS } from '../data/assessment';
import type { AssessmentType, Language, Rating } from '../types/assessment';
import type { Palette } from '../theme/palette';
import styles from '../theme/styles';

export default function QuestionScreen({
  palette,
  t,
  language,
  company,
  questionIndex,
  allAnswers,
  answeredCount,
  answer,
  note,
  flagged,
  assessmentType,
  onBack,
  onNext,
  onSelectQuestion,
  onSelect,
  onSaveNote,
  onToggleFlag,
  onShowResults,
  attachedFile,
  onToggleAttachment,
  confidenceIndex,
  onCycleConfidence,
}: {
  palette: Palette;
  t: (typeof COPY)[Language];
  language: Language;
  company: string;
  questionIndex: number;
  allAnswers: Record<number, Rating>;
  answeredCount: number;
  answer?: Rating;
  note: string;
  flagged: boolean;
  assessmentType: AssessmentType;
  onBack: () => void;
  onNext: () => void;
  onSelectQuestion: (index: number) => void;
  onSelect: (level: Rating) => void;
  onSaveNote: (note: string) => void;
  onToggleFlag: () => void;
  onShowResults: () => void;
  attachedFile: boolean;
  onToggleAttachment: () => void;
  confidenceIndex: number;
  onCycleConfidence: () => void;
}) {
  const compact = useWindowDimensions().width < 520;
  const question = QUESTIONS[questionIndex];
  const [query, setQuery] = useState('');
  const [showAreaInfo, setShowAreaInfo] = useState(!compact);
  const [editingNote, setEditingNote] = useState(false);
  const [noteDraft, setNoteDraft] = useState(note);
  const questionTotal = assessmentType === 'quick' ? 102 : 461;
  const progress = answeredCount / questionTotal;
  const generatedNote = answer === undefined
    ? 'Select one maturity level to generate a suggested observation and priority action.'
    : answer === 'na'
      ? 'This item is marked Not Applicable. Record the rationale and retain supporting evidence.'
      : `Level ${answer} (${COPY[language].levelsDesc[answer - 1]}): ${MATURITY_OPTIONS[answer - 1].description}. ${answer < 3 ? 'PRIORITY ACTION: Establish and document a clear process, assign an owner, and review implementation within 30 days.' : 'NEXT STEP: Maintain documented controls and review effectiveness during the next management review.'}`;

  return (
    <ScrollView contentContainerStyle={styles.questionContent} showsVerticalScrollIndicator={false}>
      <View style={styles.questionTopRow}>
        <Pressable accessibilityRole="button" onPress={onBack} style={styles.backLink}>
          <Text style={styles.backLinkText}>‹  {t.back}</Text>
        </Pressable>
        <Pressable accessibilityRole="button" onPress={onShowResults} style={styles.resultsShortcut}>
          <Text style={styles.resultsShortcutText}>▥  Results</Text>
        </Pressable>
      </View>
      <View style={styles.questionHeader}>
        <View style={styles.questionHeaderTitle}>
          <Text style={[styles.questionScreenTitle, compact && styles.questionScreenTitleCompact, { color: palette.text }]}>Assessment Information</Text>
          <Text style={[styles.questionMetadata, { color: palette.muted }]}>
            {company}  ·  {t.nextStep} {questionIndex + 1} of {questionTotal}
          </Text>
        </View>
        <View style={styles.questionHeaderActions}>
          <Pressable accessibilityRole="button" onPress={onCycleConfidence} style={[styles.confidenceButton, { backgroundColor: palette.surfaceRaised }]}>
            <Text style={[styles.toolbarButtonText, { color: palette.text }]}>◉  {['Confidence…', 'Low confidence', 'Medium confidence', 'High confidence'][confidenceIndex]}</Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.questionProgressHeader}>
        <View style={[styles.progressTrack, styles.progressTrackWide, { backgroundColor: palette.surfaceRaised }]}>
          <View style={[styles.progressFill, { width: `${Math.max(1, progress * 100)}%` }]} />
        </View>
        <Text style={[styles.progressCaption, { color: palette.muted }]}>
          {Math.round(progress * 100)}% Complete  ·  {answeredCount}/{questionTotal} answered
        </Text>
      </View>

      <TextInput
        value={query}
        onChangeText={setQuery}
        placeholder="⌕   Search questions…"
        placeholderTextColor={palette.placeholder}
        style={[styles.questionSearch, { color: palette.text, backgroundColor: palette.input }]}
      />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.questionRail}>
        {QUESTIONS.map((item, index) => {
          if (query && !`${item.section} ${item.prompt}`.toLowerCase().includes(query.toLowerCase())) return null;
          const selected = index === questionIndex;
          return (
            <Pressable
              key={item.section}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              onPress={() => onSelectQuestion(index)}
              style={[
                styles.questionRailItem,
                { backgroundColor: selected ? '#e4f5fb' : palette.surfaceRaised, borderColor: selected ? '#05a9c9' : 'transparent' },
              ]}
            >
              <Text style={[styles.questionRailNumber, { color: selected ? '#079bb6' : palette.text }]}>{index + 1}</Text>
              <Text style={[styles.questionRailCount, { color: selected ? '#3182a0' : palette.muted }]}>
                {allAnswers[index] === 'na' ? 'N/A' : allAnswers[index] ? '1/4' : '0/4'}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <Pressable
        accessibilityRole="button"
        accessibilityState={{ expanded: showAreaInfo }}
        onPress={() => setShowAreaInfo((value) => !value)}
        style={[styles.areaInfoCard, { backgroundColor: palette.selected, borderColor: '#087da7' }]}
      >
        <Text style={styles.areaInfoTitle}>⌄  💡 {question.section}</Text>
        {showAreaInfo && (
          <>
            <Text style={[styles.areaInfoDescription, { color: palette.text }]}>{question.description}</Text>
            <Text style={styles.evidenceHint}>▣  {question.evidence}</Text>
          </>
        )}
      </Pressable>

      <View style={[styles.questionCard, { backgroundColor: palette.surface, borderColor: palette.border }]}>
        <View style={styles.questionCardHeader}>
          <View style={styles.questionBadgeIcon}><Text style={styles.questionBadgeIconText}>◎</Text></View>
          <View style={styles.questionTitleBlock}>
            <Text style={[styles.questionAreaTitle, { color: palette.text }]}>{question.section}</Text>
            <Text style={[styles.questionMetadata, { color: palette.muted }]}>Question {questionIndex + 1} of 4</Text>
          </View>
          <Text style={[styles.weightLabel, { color: palette.muted }]}>Weight: 1x</Text>
        </View>
        <View style={styles.miniProgress}>
          {LEVELS.map((level) => (
            <View key={level} style={[styles.miniProgressSegment, { backgroundColor: answer === level ? LEVEL_COLORS[level - 1] : palette.surfaceRaised }]} />
          ))}
        </View>
        <View style={styles.levelTag}><Text style={styles.levelTagText}>L{questionIndex + 1}.1</Text><Text style={styles.levelTagLabel}>▣  Availability</Text></View>
        <Text style={[styles.questionPrompt, { color: palette.text }]}>{language === 'id' ? question.promptId : question.prompt}</Text>
        <Text style={[styles.guidanceHint, { color: palette.muted }]}>ⓘ  Tap a maturity level for assessment guidance.</Text>

        <Text style={styles.answerSectionLabel}>◯  Select one maturity level</Text>
        {MATURITY_OPTIONS.map((option) => {
          const selected = answer === option.level;
          const color = option.level === 'na' ? '#718096' : LEVEL_COLORS[option.level - 1];
          return (
            <Pressable
              key={option.level}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              onPress={() => onSelect(option.level)}
              style={[
                styles.answerOption,
                {
                  backgroundColor: selected ? palette.selected : palette.surfaceRaised,
                  borderColor: selected ? color : 'transparent',
                },
              ]}
            >
              <Text style={[styles.answerLevel, { backgroundColor: color }]}>{option.level === 'na' ? 'NA' : option.level}</Text>
              <View style={styles.answerCopy}>
                <Text style={[styles.answerDescription, { color: palette.text }]}>{option.title}</Text>
                <Text style={[styles.answerSubdescription, { color: palette.muted }]}>{option.description}</Text>
              </View>
              {selected && <Text style={[styles.answerCheck, { color }]}>✓</Text>}
            </Pressable>
          );
        })}

        <View style={styles.questionNavigation}>
          <Pressable
            accessibilityRole="button"
            disabled={questionIndex === 0}
            onPress={onBack}
            style={[styles.previousQuestionButton, { backgroundColor: palette.surfaceRaised, opacity: questionIndex === 0 ? 0.55 : 1 }]}
          >
            <Text style={[styles.secondaryButtonText, { color: palette.muted }]}>‹  Previous</Text>
          </Pressable>
          <Pressable accessibilityRole="button" onPress={onNext} style={[styles.primaryButton, styles.nextButton]}>
            <LinearGradient colors={['#079bb6', '#087fce']} style={styles.primaryGradient}>
              <Text style={styles.primaryButtonText}>{questionIndex === QUESTIONS.length - 1 ? 'Finish Sample' : 'Next'}  ›</Text>
            </LinearGradient>
          </Pressable>
        </View>

        <View style={styles.noteCard}>
          <View style={styles.noteHeading}>
            <Text style={styles.noteTitle}>🤖 Auto-Generated Note</Text>
            <View style={styles.noteActions}>
              <Pressable accessibilityRole="button" onPress={() => onSaveNote(generatedNote)} style={styles.noteActionButton}>
                <Text style={styles.noteActionBlue}>↻ Regenerate</Text>
              </Pressable>
              <Pressable accessibilityRole="button" onPress={() => { setNoteDraft(note || generatedNote); setEditingNote(true); }} style={styles.noteActionButton}>
                <Text style={styles.noteActionOrange}>✎ Edit</Text>
              </Pressable>
              <Pressable accessibilityRole="button" onPress={() => onSaveNote(note || generatedNote)} style={styles.noteKeepButton}>
                <Text style={styles.noteKeepText}>✓ Keep</Text>
              </Pressable>
            </View>
          </View>
          {editingNote ? (
            <TextInput
              multiline
              value={noteDraft}
              onChangeText={setNoteDraft}
              style={styles.noteEditor}
              placeholder="Write assessment notes…"
              placeholderTextColor="#a9a49a"
            />
          ) : (
            <Text style={styles.generatedNoteText}>{note || generatedNote}{note ? '' : `\n\nQuestion: ${question.prompt}`}</Text>
          )}
          {editingNote && (
            <Pressable accessibilityRole="button" onPress={() => { onSaveNote(noteDraft); setEditingNote(false); }} style={styles.noteKeepButton}>
              <Text style={styles.noteKeepText}>Save note</Text>
            </Pressable>
          )}
        </View>

        <View style={styles.questionToolsRow}>
          <Pressable accessibilityRole="button" onPress={onToggleAttachment} style={[styles.questionToolButton, { backgroundColor: palette.surfaceRaised }]}>
            <Text style={[styles.questionToolText, { color: palette.text }]}>{attachedFile ? '✓  GMP evidence.pdf' : '↥  Attach evidence'}</Text>
          </Pressable>
          <Pressable accessibilityRole="button" onPress={onToggleFlag} style={[styles.questionToolButton, { backgroundColor: palette.surfaceRaised }]}>
            <Text style={[styles.questionToolText, { color: flagged ? '#f4ad3d' : palette.text }]}>{flagged ? '⚑  Flagged' : '⚐  Flag'}</Text>
          </Pressable>
          <Pressable accessibilityRole="button" onPress={onCycleConfidence} style={[styles.questionToolButton, { backgroundColor: palette.surfaceRaised }]}>
            <Text numberOfLines={1} style={[styles.questionToolText, { color: palette.text }]}>{['Confidence…', 'Low confidence', 'Medium', 'High'][confidenceIndex]}</Text>
          </Pressable>
        </View>
      </View>
    </ScrollView>
  );
}
