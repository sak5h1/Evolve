import { StatusBar } from 'expo-status-bar';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useRef, useState } from 'react';
import { Alert, Platform, SafeAreaView, Share, useWindowDimensions, View } from 'react-native';
import { COPY } from './data/copy';
import { FEATURE_ACTIONS, QUESTIONS } from './data/assessment';
import AppNavigation from './components/AppNavigation';
import CompletionScreen from './screens/CompletionScreen';
import HomeScreen from './screens/HomeScreen';
import QuestionScreen from './screens/QuestionScreen';
import ResultsScreen from './screens/ResultsScreen';
import SplashScreen from './screens/SplashScreen';
import FeatureModal from './components/FeatureModal';
import { STORAGE_KEY, readPersistedState } from './storage/assessmentStorage';
import { PALETTES } from './theme/palette';
import styles from './theme/styles';
import type {
  AppScreen,
  AppDestination,
  AssessmentType,
  Feature,
  Language,
  MaturityLevel,
  PersistedState,
  Rating,
  ResultsTab,
} from './types/assessment';

type Palette = (typeof PALETTES)[keyof typeof PALETTES];

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [language, setLanguage] = useState<Language>('en');
  const [isDark, setIsDark] = useState(true);
  const [assessmentType, setAssessmentType] = useState<AssessmentType>('quick');
  const [company, setCompany] = useState('');
  const [assessor, setAssessor] = useState('');
  const [targetLevel, setTargetLevel] = useState<MaturityLevel>(4);
  const [screen, setScreen] = useState<AppScreen>('home');
  const [resultsTab, setResultsTab] = useState<ResultsTab>('overview');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, Rating>>({});
  const [flagged, setFlagged] = useState<number[]>([]);
  const [notes, setNotes] = useState<Record<number, string>>({});
  const [notesDraft, setNotesDraft] = useState('');
  const [featureModal, setFeatureModal] = useState<Feature | null>(null);
  const [history, setHistory] = useState<string[]>([]);
  const [completedActions, setCompletedActions] = useState<string[]>([]);
  const [attachedFile, setAttachedFile] = useState(false);
  const [confidenceIndex, setConfidenceIndex] = useState(0);
  const [storageReady, setStorageReady] = useState(false);
  const storageErrorReported = useRef(false);
  const t = COPY[language];
  const palette = isDark ? PALETTES.dark : PALETTES.light;
  const windowWidth = useWindowDimensions().width;
  const desktopLayout = Platform.OS === 'web' && windowWidth >= 860;

  useEffect(() => {
    const timeout = setTimeout(() => setShowSplash(false), 2200);
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    let active = true;
    const restore = async () => {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (!active) return;
        if (stored) {
          const restored = readPersistedState(JSON.parse(stored) as unknown);
          if (!restored) {
            throw new Error('The saved assessment data is invalid and could not be restored.');
          }
          setLanguage(restored.language);
          setIsDark(restored.isDark);
          setAssessmentType(restored.assessmentType);
          setCompany(restored.company);
          setAssessor(restored.assessor);
          setTargetLevel(restored.targetLevel);
          setScreen(restored.screen);
          setQuestionIndex(restored.questionIndex);
          setAnswers(restored.answers);
          setFlagged(restored.flagged);
          setNotes(restored.notes);
          setHistory(restored.history);
          setCompletedActions(restored.completedActions);
        }
      } catch (error) {
        if (active && !storageErrorReported.current) {
          storageErrorReported.current = true;
          Alert.alert(
            'Could not restore assessment',
            error instanceof Error ? error.message : 'The saved assessment could not be read.',
          );
        }
      } finally {
        if (active) setStorageReady(true);
      }
    };
    void restore();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!storageReady) return;
    const timeout = setTimeout(() => {
      const saved: PersistedState = {
        language,
        isDark,
        assessmentType,
        company,
        assessor,
        targetLevel,
        screen,
        questionIndex,
        answers,
        flagged,
        notes,
        history,
        completedActions,
      };
      void AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(saved))
        .then(() => {
          storageErrorReported.current = false;
        })
        .catch((error: unknown) => {
          if (storageErrorReported.current) return;
          storageErrorReported.current = true;
          Alert.alert(
            'Could not save assessment',
            error instanceof Error ? error.message : 'Progress could not be saved on this device.',
          );
        });
    }, 300);
    return () => clearTimeout(timeout);
  }, [
    storageReady,
    language,
    isDark,
    assessmentType,
    company,
    assessor,
    targetLevel,
    screen,
    questionIndex,
    answers,
    flagged,
    notes,
    history,
    completedActions,
  ]);

  const startAssessment = () => {
    if (!company.trim() || !assessor.trim()) {
      Alert.alert(t.assessmentType, t.required);
      return;
    }
    setQuestionIndex(0);
    setAnswers({});
    setFlagged([]);
    setNotes({});
    setScreen('questions');
  };

  const loadDemo = (level: MaturityLevel) => {
    setCompany('Evolve Pharma');
    setAssessor('Demo Assessor');
    setTargetLevel(level);
    setAssessmentType('quick');
    setQuestionIndex(0);
    setAnswers({});
    setFlagged([]);
    setNotes({});
    setScreen('questions');
  };

  const moveQuestion = (direction: -1 | 1) => {
    if (direction === 1 && !answers[questionIndex]) {
      Alert.alert(t.question, t.answerFirst);
      return;
    }
    const nextIndex = questionIndex + direction;
    if (nextIndex < 0) {
      setScreen('home');
      return;
    }
    if (nextIndex >= QUESTIONS.length) {
      setHistory((current) => [
        `${company || 'Pharma Evolve'} · Level ${targetLevel} · ${new Date().toLocaleDateString()}`,
        ...current,
      ].slice(0, 10));
      setScreen('complete');
      return;
    }
    setQuestionIndex(nextIndex);
  };

  const showFeature = (feature: Feature) => {
    if (feature === 'notes') setNotesDraft(notes[questionIndex] ?? '');
    setFeatureModal(feature);
  };

  const featureTitle = (feature: Feature) => {
    switch (feature) {
      case 'autoSave': return t.features[0][0];
      case 'history': return t.historyTitle;
      case 'notes': return t.notesTitle;
      case 'benchmark': return t.benchmarkTitle;
      case 'export': return t.exportTitle;
      case 'review': return t.features[5][0];
    }
  };

  const featureDescription = (feature: Feature) => {
    switch (feature) {
      case 'autoSave': return t.features[0][1];
      case 'history': return history.length ? '' : t.historyEmpty;
      case 'notes': return t.notesPlaceholder;
      case 'benchmark': return t.benchmarkBody;
      case 'export': return t.exportBody;
      case 'review':
        return flagged.length
          ? flagged.map((index) => `${index + 1}. ${QUESTIONS[index].area}`).join('\n')
          : t.reviewEmpty;
    }
  };

  const shareSummary = async () => {
    try {
      await Share.share({
        message: `${company || 'Pharma Evolve'} — GMP maturity assessment\nAssessor: ${assessor || '—'}\nTarget level: ${targetLevel}\nQuestions answered: ${Object.keys(answers).length}`,
      });
    } catch {
      Alert.alert(t.exportTitle, 'Unable to open the share sheet on this device.');
    }
  };

  const viewResults = () => {
    setResultsTab('overview');
    setScreen('results');
  };

  const navigateTo = (destination: AppDestination) => {
    if (destination === 'home') {
      setScreen('home');
    } else if (destination === 'assessment') {
      if (screen === 'home' && Object.keys(answers).length === 0) {
        startAssessment();
      } else {
        setScreen('questions');
      }
    } else if (destination === 'results') {
      viewResults();
    } else {
      setResultsTab('roadmap');
      setScreen('results');
    }
  };

  const activeDestination: AppDestination =
    screen === 'home'
      ? 'home'
      : screen === 'questions'
        ? 'assessment'
        : screen === 'results' && resultsTab === 'roadmap'
          ? 'roadmap'
          : 'results';

  const toggleAction = (action: string) => {
    setCompletedActions((current) =>
      current.includes(action) ? current.filter((item) => item !== action) : [...current, action],
    );
  };

  const saveNotes = () => {
    setNotes((current) => ({ ...current, [questionIndex]: notesDraft }));
    setFeatureModal(null);
  };

  const shareAndClose = () => {
    setFeatureModal(null);
    void shareSummary();
  };

  if (showSplash) return <SplashScreen />;

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: palette.background }]}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <View style={[styles.app, desktopLayout && styles.appDesktop]}>
        {desktopLayout && (
          <AppNavigation
            active={activeDestination}
            desktop
            labels={{
              home: t.navHome,
              assessment: t.navAssessment,
              results: t.navResults,
              roadmap: t.navRoadmap,
              group: t.navGroup,
            }}
            palette={palette}
            onSelect={navigateTo}
          />
        )}
        <View style={styles.mainContent}>
          {screen === 'home' && (
            <HomeScreen
              palette={palette}
              language={language}
              isDark={isDark}
              assessmentType={assessmentType}
              company={company}
              assessor={assessor}
              targetLevel={targetLevel}
              t={t}
              setLanguage={setLanguage}
              setAssessmentType={setAssessmentType}
              setCompany={setCompany}
              setAssessor={setAssessor}
              setTargetLevel={setTargetLevel}
              onToggleTheme={() => setIsDark((value) => !value)}
              onFeature={showFeature}
              onStart={startAssessment}
              onLoadDemo={loadDemo}
            />
          )}
          {screen === 'questions' && (
            <QuestionScreen
              palette={palette}
              t={t}
              language={language}
              company={company}
              questionIndex={questionIndex}
              allAnswers={answers}
              answeredCount={Object.keys(answers).length}
              answer={answers[questionIndex]}
              note={notes[questionIndex] ?? ''}
              flagged={flagged.includes(questionIndex)}
              assessmentType={assessmentType}
              onBack={() => moveQuestion(-1)}
              onNext={() => moveQuestion(1)}
              onSelectQuestion={setQuestionIndex}
              onSelect={(level) => setAnswers((current) => ({ ...current, [questionIndex]: level }))}
              onSaveNote={(value) => setNotes((current) => ({ ...current, [questionIndex]: value }))}
              onToggleFlag={() =>
                setFlagged((current) =>
                  current.includes(questionIndex)
                    ? current.filter((index) => index !== questionIndex)
                    : [...current, questionIndex],
                )
              }
              onShowResults={viewResults}
              attachedFile={attachedFile}
              onToggleAttachment={() => setAttachedFile((value) => !value)}
              confidenceIndex={confidenceIndex}
              onCycleConfidence={() => setConfidenceIndex((value) => (value + 1) % 4)}
            />
          )}
          {screen === 'results' && (
            <ResultsScreen
              palette={palette}
              company={company}
              assessor={assessor}
              targetLevel={targetLevel}
              answers={answers}
              assessmentType={assessmentType}
              activeTab={resultsTab}
              completedActions={completedActions}
              onTabChange={setResultsTab}
              onBack={() => setScreen('home')}
              onEdit={() => setScreen('questions')}
              onToggleAction={toggleAction}
              onExport={() => void shareSummary()}
            />
          )}
          {screen === 'complete' && (
            <CompletionScreen palette={palette} t={t} onViewResults={viewResults} onHome={() => setScreen('home')} />
          )}
        </View>
        {!desktopLayout && (
          <AppNavigation
            active={activeDestination}
            desktop={false}
            labels={{
              home: t.navHome,
              assessment: t.navAssessment,
              results: t.navResults,
              roadmap: t.navRoadmap,
              group: t.navGroup,
            }}
            palette={palette}
            onSelect={navigateTo}
          />
        )}
      </View>
      <FeatureModal
        visible={featureModal !== null}
        feature={featureModal}
        palette={palette}
        t={t}
        title={featureModal ? featureTitle(featureModal) : ''}
        description={featureModal ? featureDescription(featureModal) : ''}
        history={history}
        notesDraft={notesDraft}
        setNotesDraft={setNotesDraft}
        onClose={() => setFeatureModal(null)}
        onSaveNote={saveNotes}
        onShare={shareAndClose}
      />
    </SafeAreaView>
  );
}
