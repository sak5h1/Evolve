import { useWindowDimensions, Pressable, ScrollView, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COPY } from '../data/copy';
import { FEATURE_ACTIONS, FEATURE_ICONS, LEVELS, LEVEL_COLORS } from '../data/assessment';
import type { AssessmentType, Feature, Language, MaturityLevel } from '../types/assessment';
import type { Palette } from '../theme/palette';
import styles from '../theme/styles';
import { AssessmentCard, DemoButton, Field, SectionCard } from '../components/AssessmentComponents';

type Props = {
  palette: Palette; language: Language; isDark: boolean; assessmentType: AssessmentType;
  company: string; assessor: string; targetLevel: MaturityLevel; t: (typeof COPY)[Language];
  setLanguage: (language: Language) => void; setAssessmentType: (type: AssessmentType) => void; setCompany: (value: string) => void;
  setAssessor: (value: string) => void; setTargetLevel: (level: MaturityLevel) => void;
  onToggleTheme: () => void; onFeature: (feature: Feature) => void; onStart: () => void;
  onLoadDemo: (level: MaturityLevel) => void;
};

export default function HomeScreen({ palette, language, isDark, assessmentType, company, assessor, targetLevel, t, setLanguage, setAssessmentType, setCompany, setAssessor, setTargetLevel, onToggleTheme, onFeature, onStart, onLoadDemo }: Props) {
  const compact = useWindowDimensions().width < 520;
  return (
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.topBar}>
              <View style={[styles.languageSwitch, { backgroundColor: palette.surface }]}>
                <Text style={[styles.languageLabel, { color: palette.muted }]}>{t.language}:</Text>
                <Pressable
                  accessibilityRole="button"
                  accessibilityState={{ selected: language === 'en' }}
                  onPress={() => setLanguage('en')}
                  style={[styles.languageButton, language === 'en' && styles.languageButtonActive]}
                >
                  <Text style={styles.languageButtonText}>🇬🇧 English</Text>
                </Pressable>
                <Pressable
                  accessibilityRole="button"
                  accessibilityState={{ selected: language === 'id' }}
                  onPress={() => setLanguage('id')}
                  style={[styles.languageButton, language === 'id' && styles.languageButtonActive]}
                >
                  <Text style={styles.languageButtonText}>🇮🇩 Indonesia</Text>
                </Pressable>
              </View>
              <Pressable
                accessibilityRole="button"
                onPress={onToggleTheme}
                style={[styles.themeToggle, { borderColor: '#079fbd', backgroundColor: palette.surface }]}
              >
                <Text style={[styles.themeToggleText, { color: palette.text }]}>{isDark ? t.light : t.dark}</Text>
              </Pressable>
            </View>

            <LinearGradient
              colors={['#0b9db5', '#397cf1']}
              start={{ x: 0, y: 0.5 }}
              end={{ x: 1, y: 0.5 }}
              style={styles.hero}
            >
              <Text style={styles.heroShield}>⬡</Text>
              <Text style={styles.heroTitle}>{t.heading}</Text>
              <Text style={styles.heroSubtitle}>{t.subheading}</Text>
              <Text style={styles.heroDescription}>{t.description}</Text>
              <View style={styles.statsRow}>
                <Text style={styles.stat}>▣  {assessmentType === 'quick' ? '102' : '461'} {t.questions}</Text>
                <Text style={styles.stat}>▦  23 {t.areas}</Text>
                <Text style={styles.stat}>★  5 {t.levels}</Text>
              </View>
            </LinearGradient>

            <SectionCard palette={palette} title={`◎  ${t.assessmentType}`}>
              <View style={[styles.typeRow, compact && styles.compactColumn]}>
                <AssessmentCard
                  palette={palette}
                  selected={assessmentType === 'quick'}
                  title={t.quickTitle}
                  subtitle={t.quickSub}
                  description={t.quickDescription}
                  count="▣  102 Questions"
                  duration="◴  ~30 min"
                  onPress={() => setAssessmentType('quick')}
                />
                <AssessmentCard
                  palette={palette}
                  selected={assessmentType === 'detailed'}
                  title={t.detailedTitle}
                  subtitle={t.detailedSub}
                  description={t.detailedDescription}
                  count="▣  461 Questions"
                  duration="◴  ~2–3 hours"
                  onPress={() => setAssessmentType('detailed')}
                />
              </View>
            </SectionCard>

            <SectionCard palette={palette} title={`📝 ${language === 'en' ? 'Assessment Information' : 'Informasi Penilaian'}`}>
              <View style={[styles.inputRow, compact && styles.compactColumn]}>
                <Field
                  palette={palette}
                  label={t.company}
                  placeholder={t.companyPlaceholder}
                  value={company}
                  onChangeText={setCompany}
                />
                <Field
                  palette={palette}
                  label={t.assessor}
                  placeholder={t.assessorPlaceholder}
                  value={assessor}
                  onChangeText={setAssessor}
                />
              </View>
              <Text style={[styles.fieldLabel, { color: palette.muted, marginTop: 18 }]}>{t.target}</Text>
              <View style={styles.levelRow}>
                {LEVELS.map((level) => {
                  const selected = targetLevel === level;
                  return (
                    <Pressable
                      key={level}
                      accessibilityRole="button"
                      accessibilityLabel={`Level ${level}, ${t.levelsDesc[level - 1]}`}
                      accessibilityState={{ selected }}
                      onPress={() => setTargetLevel(level)}
                      style={[
                        styles.levelCard,
                        {
                          backgroundColor: selected ? palette.selected : palette.surfaceRaised,
                          borderColor: selected ? LEVEL_COLORS[level - 1] : 'transparent',
                        },
                      ]}
                    >
                      <Text style={[styles.levelNumber, { color: LEVEL_COLORS[level - 1] }]}>{level}</Text>
                      <Text numberOfLines={1} style={[styles.levelDescription, { color: palette.muted }]}>
                        {t.levelsDesc[level - 1]}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </SectionCard>

            <View style={styles.featureGrid}>
              {t.features.map(([title, detail], index) => (
                <Pressable
                  key={title}
                  accessibilityRole="button"
                  onPress={() => onFeature(FEATURE_ACTIONS[index])}
                  style={[
                    styles.featureCard,
                    compact && styles.featureCardCompact,
                    { backgroundColor: palette.surface, borderColor: palette.border },
                  ]}
                >
                  <Text style={styles.featureIcon}>{FEATURE_ICONS[index]}</Text>
                  <View style={styles.featureText}>
                    <Text numberOfLines={1} style={[styles.featureTitle, compact && styles.featureTitleCompact, { color: palette.text }]}>{title}</Text>
                    <Text numberOfLines={1} style={[styles.featureDetail, compact && styles.featureDetailCompact, { color: palette.muted }]}>{detail}</Text>
                  </View>
                </Pressable>
              ))}
            </View>

            <Pressable accessibilityRole="button" onPress={onStart} style={styles.primaryButton}>
              <LinearGradient colors={['#079bb6', '#397bf2']} style={styles.primaryGradient}>
                <Text style={styles.primaryButtonText}>{t.start}   ›</Text>
              </LinearGradient>
            </Pressable>

            <View style={styles.demoRow}>
              <DemoButton
                palette={palette}
                icon="▷"
                title={t.demo}
                detail={`⭐ ${t.demoHigh}`}
                color="#12ca79"
                onPress={() => onLoadDemo(4)}
              />
              <DemoButton
                palette={palette}
                icon="!"
                title={t.demo}
                detail={`⚠ ${t.demoLow}`}
                color="#fb5862"
                onPress={() => onLoadDemo(2)}
              />
              <DemoButton
                palette={palette}
                icon="▤"
                title={t.demo}
                detail={`▥ ${t.demoBenchmark}`}
                color="#428bfa"
                onPress={() => onLoadDemo(3)}
              />
            </View>
            <Text style={[styles.brandFooter, { color: palette.muted }]}>PHARMA EVOLVE  ·  FORGE QUANTUM SOLUTION</Text>
          </ScrollView>

  );
}
