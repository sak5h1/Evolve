import { useState } from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, ScrollView, Text, useWindowDimensions, View } from 'react-native';
import { GMP_AREAS, ROADMAP_ACTIONS, RESULT_TABS } from '../data/assessment';
import { isMaturityLevel } from '../utils/maturity';
import type { AssessmentType, MaturityLevel, Rating, ResultsTab } from '../types/assessment';
import type { Palette } from '../theme/palette';
import styles from '../theme/styles';

export default function ResultsScreen({
  palette,
  company,
  assessor,
  targetLevel,
  answers,
  assessmentType,
  activeTab,
  completedActions,
  onTabChange,
  onBack,
  onEdit,
  onToggleAction,
  onExport,
}: {
  palette: Palette;
  company: string;
  assessor: string;
  targetLevel: MaturityLevel;
  answers: Record<number, Rating>;
  assessmentType: AssessmentType;
  activeTab: ResultsTab;
  completedActions: string[];
  onTabChange: (tab: ResultsTab) => void;
  onBack: () => void;
  onEdit: () => void;
  onToggleAction: (action: string) => void;
  onExport: () => void;
}) {
  const compact = useWindowDimensions().width < 520;
  const numericAnswers = Object.values(answers).filter(isMaturityLevel);
  const score = numericAnswers.length
    ? numericAnswers.reduce((sum, value) => sum + value, 0) / numericAnswers.length
    : 0;
  const answeredCount = Object.keys(answers).length;
  const totalQuestions = assessmentType === 'quick' ? 102 : 461;
  const completion = Math.round((answeredCount / totalQuestions) * 100);
  const gap = Math.max(0, targetLevel - score);
  const riskScore = Math.max(0, 100 - Math.round((score / 5) * 100));
  const actionTotal = ROADMAP_ACTIONS.reduce((sum, area) => sum + area.actions.length, 0);

  return (
    <ScrollView contentContainerStyle={styles.resultsContent} showsVerticalScrollIndicator={false}>
      <View style={styles.resultsHeader}>
        <View style={styles.resultsHeading}>
          <Pressable accessibilityRole="button" onPress={onBack} style={styles.backLink}>
            <Text style={styles.backLinkText}>‹  Dashboard</Text>
          </Pressable>
          <Text style={[styles.resultsTitle, { color: palette.text }]}>Assessment Results</Text>
          <Text style={[styles.questionMetadata, { color: palette.muted }]}>
            {company || 'Pharma Evolve'}  ·  {assessor || 'Sample assessor'}  ·  {answeredCount}/{totalQuestions} answered
          </Text>
        </View>
        <View style={styles.resultsActions}>
          <Pressable accessibilityRole="button" onPress={onEdit} style={[styles.toolbarButton, { backgroundColor: palette.surfaceRaised }]}>
            <Text style={[styles.toolbarButtonText, { color: palette.text }]}>✎  Edit</Text>
          </Pressable>
          <Pressable accessibilityRole="button" onPress={onExport} style={[styles.toolbarButton, { backgroundColor: palette.surfaceRaised }]}>
            <Text style={[styles.toolbarButtonText, { color: palette.text }]}>⇩  Export</Text>
          </Pressable>
          <Pressable accessibilityRole="button" onPress={onExport} style={[styles.emailButton, { backgroundColor: palette.surfaceRaised }]}>
            <Text style={[styles.toolbarButtonText, { color: '#f4b34d' }]}>✉  Email Report</Text>
          </Pressable>
        </View>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.resultTabs}>
        {RESULT_TABS.map((tab) => {
          const selected = activeTab === tab.id;
          return (
            <Pressable
              key={tab.id}
              accessibilityRole="tab"
              accessibilityState={{ selected }}
              onPress={() => onTabChange(tab.id)}
              style={[styles.resultTab, { borderBottomColor: selected ? '#08a6c4' : 'transparent' }]}
            >
              <Text style={[styles.resultTabText, { color: selected ? '#08b4d2' : palette.muted }]}>{tab.label}</Text>
            </Pressable>
          );
        })}
      </ScrollView>

      {activeTab === 'overview' && (
        <>
          <View style={styles.metricsGrid}>
            <MetricCard palette={palette} title="◷  Maturity Score" value={score.toFixed(1)} subtitle={`Level ${score < 1.5 ? 1 : Math.min(5, Math.floor(score))} · Initial`} color="#f04c50" />
            <MetricCard palette={palette} title="⚠  Risk Score" value={String(riskScore)} subtitle={riskScore > 70 ? 'High Risk' : 'Moderate Risk'} color="#f04c50" />
            <MetricCard palette={palette} title="◎  Gap to Target" value={gap.toFixed(1)} subtitle={`to Level ${targetLevel}`} color="#f2a51b" />
            <MetricCard palette={palette} title="☑  Completion" value={`${completion}%`} subtitle={`${answeredCount}/${totalQuestions}`} color="#22c879" />
            <MetricCard palette={palette} wide={compact} title="▥  vs Industry" value={score >= 3.2 ? '↑' : '↓'} subtitle="Global avg: 3.2" color={score >= 3.2 ? '#20c985' : '#f04c50'} />
          </View>
          <View style={styles.resultsColumns}>
            <View style={[styles.resultPanel, { backgroundColor: palette.surface, borderColor: palette.border }]}>
              <Text style={[styles.resultPanelTitle, { color: '#18ca79' }]}>↗  Top Strengths</Text>
              {[...GMP_AREAS].sort((a, b) => b.score - a.score).slice(0, 4).map((area, index) => (
                <View key={area.name} style={[styles.areaScoreRow, { backgroundColor: index % 2 === 0 ? palette.surfaceRaised : 'transparent' }]}>
                  <Text style={styles.rankLabel}>#{index + 1}</Text>
                  <Text numberOfLines={1} style={[styles.areaScoreName, { color: palette.text }]}>{area.name}</Text>
                  <Text style={styles.scorePill}>{area.score.toFixed(1)}</Text>
                </View>
              ))}
            </View>
            <View style={[styles.resultPanel, { backgroundColor: palette.surface, borderColor: palette.border }]}>
              <Text style={[styles.resultPanelTitle, { color: '#f1a51a' }]}>⌁  Improvement Areas</Text>
              {[...GMP_AREAS].sort((a, b) => a.score - b.score).slice(0, 3).map((area, index) => (
                <View key={area.name} style={[styles.areaScoreRow, { backgroundColor: palette.surfaceRaised }]}>
                  <Text style={styles.rankLabel}>#{index + 1}</Text>
                  <Text numberOfLines={1} style={[styles.areaScoreName, { color: palette.text }]}>{area.name}</Text>
                  <Text style={[styles.scorePill, styles.lowScorePill]}>{area.score.toFixed(1)}</Text>
                </View>
              ))}
            </View>
          </View>
          <LinearGradient colors={['#079bb6', '#397bf2']} style={styles.roadmapCta}>
            <Text style={styles.roadmapCtaIcon}>ϟ</Text>
            <View style={styles.roadmapCtaCopy}>
              <Text style={styles.roadmapCtaTitle}>Ready to Improve?</Text>
              <Text style={styles.roadmapCtaText}>Review prioritized actions to close the {gap.toFixed(1)} level gap.</Text>
            </View>
            <Pressable accessibilityRole="button" onPress={() => onTabChange('roadmap')} style={styles.roadmapCtaButton}>
              <Text style={styles.roadmapCtaButtonText}>View Roadmap  ›</Text>
            </Pressable>
          </LinearGradient>
        </>
      )}

      {activeTab === 'analytics' && (
        <View style={[styles.resultPanel, styles.analyticsPanel, { backgroundColor: palette.surface, borderColor: palette.border }]}>
          <Text style={[styles.resultPanelTitle, { color: palette.text }]}>Maturity Level Distribution</Text>
          <Text style={[styles.questionMetadata, { color: palette.muted }]}>Static sample profile across assessed GMP indicators.</Text>
          {[['Level 1 · Initial', 31, '#f04c50'], ['Level 2 · Developing', 24, '#fa812b'], ['Level 3 · Defined', 22, '#f0bb29'], ['Level 4 · Managed', 15, '#19c87a'], ['Level 5 · Optimized', 8, '#09b9d1']].map(([label, value, color]) => (
            <View key={String(label)} style={styles.analyticsRow}>
              <View style={styles.analyticsLabelRow}>
                <Text style={[styles.analyticsLabel, { color: palette.text }]}>{label}</Text>
                <Text style={[styles.analyticsValue, { color: palette.muted }]}>{value}%</Text>
              </View>
              <View style={[styles.analyticsTrack, { backgroundColor: palette.surfaceRaised }]}>
                <View style={[styles.analyticsBar, { width: `${value}%`, backgroundColor: color }]} />
              </View>
            </View>
          ))}
          <Text style={[styles.staticDataNote, { color: palette.muted }]}>Illustrative sample analytics — full assessment results are not included in this prototype.</Text>
        </View>
      )}

      {activeTab === 'benchmark' && (
        <View style={[styles.resultPanel, styles.analyticsPanel, { backgroundColor: palette.surface, borderColor: palette.border }]}>
          <Text style={[styles.resultPanelTitle, { color: palette.text }]}>Pharmaceutical Industry Benchmark</Text>
          <Text style={[styles.questionMetadata, { color: palette.muted }]}>Illustrative comparison with static sample figures.</Text>
          <View style={styles.benchmarkScoreRow}>
            <View style={styles.benchmarkMetric}>
              <Text style={[styles.metricValue, { color: '#0aa8c7' }]}>{score.toFixed(1)}</Text>
              <Text style={[styles.metricSubtitle, { color: palette.muted }]}>Your maturity</Text>
            </View>
            <View style={[styles.benchmarkDivider, { backgroundColor: palette.border }]} />
            <View style={styles.benchmarkMetric}>
              <Text style={[styles.metricValue, { color: '#74839a' }]}>3.2</Text>
              <Text style={[styles.metricSubtitle, { color: palette.muted }]}>Global average</Text>
            </View>
            <View style={[styles.benchmarkDivider, { backgroundColor: palette.border }]} />
            <View style={styles.benchmarkMetric}>
              <Text style={[styles.metricValue, { color: '#20c985' }]}>4.1</Text>
              <Text style={[styles.metricSubtitle, { color: palette.muted }]}>Top quartile</Text>
            </View>
          </View>
          <Text style={[styles.benchmarkFootnote, { color: palette.muted }]}>Benchmark values are sample data for this prototype and are not based on submitted assessments.</Text>
        </View>
      )}

      {activeTab === 'areas' && (
        <View style={styles.areaList}>
          {GMP_AREAS.map((area, index) => (
            <View key={area.name} style={[styles.areaResultCard, { backgroundColor: palette.surface, borderColor: palette.border }]}>
              <View style={styles.areaResultHeader}>
                <View style={[styles.areaIndexBadge, { backgroundColor: palette.surfaceRaised }]}><Text style={[styles.areaIndexText, { color: palette.muted }]}>{String(index + 1).padStart(2, '0')}</Text></View>
                <View style={styles.areaResultCopy}>
                  <Text style={[styles.areaResultTitle, { color: palette.text }]}>{area.name}</Text>
                  <Text style={[styles.questionMetadata, { color: palette.muted }]}>{area.questions} assessment indicators</Text>
                </View>
                <Text style={[styles.areaResultScore, { color: area.score < 2 ? '#f05a5b' : '#f0ae23' }]}>{area.score.toFixed(1)}</Text>
              </View>
              <View style={[styles.analyticsTrack, { backgroundColor: palette.surfaceRaised }]}>
                <View style={[styles.analyticsBar, { width: `${(area.score / 5) * 100}%`, backgroundColor: area.score < 2 ? '#f05a5b' : '#f0ae23' }]} />
              </View>
              <Text style={[styles.areaGapText, { color: palette.muted }]}>{area.gap}</Text>
            </View>
          ))}
        </View>
      )}

      {activeTab === 'gaps' && (
        <View style={styles.areaList}>
          {GMP_AREAS.filter((area) => area.score < targetLevel).map((area, index) => (
            <View key={area.name} style={[styles.gapCard, { backgroundColor: palette.surface, borderColor: palette.border }]}>
              <View style={styles.gapRank}><Text style={styles.gapRankText}>{index + 1}</Text></View>
              <View style={styles.areaResultCopy}>
                <Text style={[styles.areaResultTitle, { color: palette.text }]}>{area.name}</Text>
                <Text style={[styles.areaGapText, { color: palette.muted }]}>{area.gap}</Text>
              </View>
              <Text style={styles.gapBadge}>Gap {(targetLevel - area.score).toFixed(1)}</Text>
            </View>
          ))}
        </View>
      )}

      {activeTab === 'roadmap' && (
        <ImprovementRoadmap
          palette={palette}
          completedActions={completedActions}
          onToggleAction={onToggleAction}
          actionTotal={actionTotal}
          gap={gap}
          targetLevel={targetLevel}
          currentScore={score}
        />
      )}
    </ScrollView>
  );
}
function MetricCard({
  palette,
  title,
  value,
  subtitle,
  color,
  wide = false,
}: {
  palette: Palette;
  title: string;
  value: string;
  subtitle: string;
  color: string;
  wide?: boolean;
}) {
  return (
    <View style={[styles.metricCard, wide && styles.metricCardWide, { backgroundColor: palette.surface, borderColor: palette.border }]}>
      <Text numberOfLines={1} style={[styles.metricTitle, wide && styles.metricTitleWide, { color: palette.muted }]}>{title}</Text>
      <Text style={[styles.metricValue, wide && styles.metricValueWide, { color }]}>{value}</Text>
      <Text numberOfLines={1} style={[styles.metricSubtitle, wide && styles.metricSubtitleWide, { color: palette.muted }]}>{subtitle}</Text>
    </View>
  );
}

function ImprovementRoadmap({
  palette,
  completedActions,
  onToggleAction,
  actionTotal,
  gap,
  targetLevel,
  currentScore,
}: {
  palette: Palette;
  completedActions: string[];
  onToggleAction: (action: string) => void;
  actionTotal: number;
  gap: number;
  targetLevel: MaturityLevel;
  currentScore: number;
}) {
  const [expandedArea, setExpandedArea] = useState(0);
  const priorities = [
    { name: 'Critical', color: '#f0444b', count: 5 },
    { name: 'High', color: '#f47721', count: 4 },
    { name: 'Medium', color: '#f0b323', count: 3 },
    { name: 'Low', color: '#21c982', count: 3 },
  ];
  const completion = actionTotal ? Math.round((completedActions.length / actionTotal) * 100) : 0;

  return (
    <View style={styles.roadmapContent}>
      <LinearGradient colors={['#109dbd', '#5857ee']} style={styles.roadmapHero}>
        <View style={styles.roadmapHeroIcon}><Text style={styles.roadmapHeroIconText}>⚑</Text></View>
        <View style={styles.roadmapHeroCopy}>
          <Text style={styles.roadmapHeroTitle}>Interactive Improvement Roadmap</Text>
          <Text style={styles.roadmapHeroSubtitle}>A practical journey to your target Level {targetLevel}</Text>
        </View>
        <Text style={styles.roadmapScore}>{currentScore.toFixed(1)}<Text style={styles.roadmapScoreTarget}> → {targetLevel}.0</Text></Text>
      </LinearGradient>

      <View style={[styles.roadmapProgressCard, { backgroundColor: palette.surface, borderColor: palette.border }]}>
        <View style={styles.roadmapProgressHeading}>
          <Text style={[styles.roadmapProgressTitle, { color: palette.text }]}>Overall Progress</Text>
          <Text style={styles.roadmapProgressPercent}>{completion}%</Text>
        </View>
        <View style={[styles.analyticsTrack, { backgroundColor: palette.surfaceRaised }]}>
          <View style={[styles.analyticsBar, { width: `${completion}%`, backgroundColor: '#5857ee' }]} />
        </View>
        <Text style={[styles.roadmapActionCount, { color: palette.muted }]}>{completedActions.length} / {actionTotal} actions completed  ·  {gap.toFixed(1)} level gap</Text>
        <View style={styles.priorityRow}>
          {priorities.map((priority) => (
            <View key={priority.name} style={[styles.priorityPill, { backgroundColor: palette.surfaceRaised }]}>
              <Text style={[styles.priorityPillText, { color: priority.color }]}>●  {priority.name}  {priority.count}</Text>
            </View>
          ))}
        </View>
      </View>

      {ROADMAP_ACTIONS.map((area, index) => {
        const expanded = expandedArea === index;
        const areaCompleted = area.actions.filter((action) => completedActions.includes(`${area.area}:${action}`)).length;
        return (
          <View
            key={area.area}
            style={[
              styles.roadmapAreaCard,
              { backgroundColor: palette.surface, borderColor: expanded ? '#ed454b' : palette.border },
            ]}
          >
            <Pressable accessibilityRole="button" accessibilityState={{ expanded }} onPress={() => setExpandedArea(expanded ? -1 : index)} style={styles.roadmapAreaHeading}>
              <View style={[styles.roadmapStep, { backgroundColor: index === 0 ? '#f0444b' : palette.surfaceRaised }]}><Text style={styles.roadmapStepText}>{index + 1}</Text></View>
              <View style={styles.roadmapAreaCopy}>
                <Text style={[styles.roadmapAreaTitle, { color: palette.text }]}>{area.area}</Text>
                <Text style={[styles.roadmapAreaMeta, { color: palette.muted }]}>Level: {currentScore.toFixed(1)} → {targetLevel}  ·  ◷  0–3 months</Text>
              </View>
              <Text style={[styles.roadmapAreaCount, { color: palette.muted }]}>{areaCompleted}/{area.actions.length}  ⌄</Text>
            </Pressable>
            {expanded && (
              <View style={styles.roadmapActionList}>
                <View style={styles.actionListHeading}>
                  <Text style={styles.actionListTitle}>✓  Recommended Actions</Text>
                  <Text style={[styles.actionListHint, { color: palette.muted }]}>Tap to mark complete</Text>
                </View>
                {area.actions.map((action, actionIndex) => {
                  const actionId = `${area.area}:${action}`;
                  const isCompleted = completedActions.includes(actionId);
                  return (
                    <Pressable
                      key={actionId}
                      accessibilityRole="checkbox"
                      accessibilityState={{ checked: isCompleted }}
                      onPress={() => onToggleAction(actionId)}
                      style={[styles.roadmapActionRow, { backgroundColor: palette.surfaceRaised }]}
                    >
                      <View style={[styles.actionCheckbox, { borderColor: isCompleted ? '#18c97a' : '#ef4c53', backgroundColor: isCompleted ? '#18c97a' : 'transparent' }]}>
                        <Text style={styles.actionCheckboxText}>{isCompleted ? '✓' : ''}</Text>
                      </View>
                      <View style={styles.roadmapActionCopy}>
                        <Text style={[styles.roadmapActionTitle, { color: isCompleted ? palette.muted : palette.text }]}>{action}</Text>
                        <Text style={[styles.roadmapActionMeta, { color: palette.muted }]}>◷  {actionIndex === 0 ? '2–4 weeks' : actionIndex === 1 ? '3–6 weeks' : '2–3 weeks'}</Text>
                      </View>
                      <Text style={[styles.actionStepBadge, { color: priorities[Math.min(index, priorities.length - 1)].color }]}>Step {actionIndex + 1}</Text>
                    </Pressable>
                  );
                })}
              </View>
            )}
          </View>
        );
      })}

      {completedActions.length === actionTotal && (
        <View style={styles.targetReachedCard}>
          <Text style={styles.targetReachedIcon}>🏆</Text>
          <View style={styles.roadmapAreaCopy}>
            <Text style={styles.targetReachedTitle}>Target Level {targetLevel} reached!</Text>
            <Text style={styles.targetReachedText}>All sample roadmap actions are complete.</Text>
          </View>
        </View>
      )}
    </View>
  );
}
