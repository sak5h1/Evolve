import type { Feature, MaturityLevel, ResultsTab } from '../types/assessment';

export const QUESTIONS = [
  {
    area: 'Quality Management',
    section: 'Vision, Mission, Values & Company Culture',
    prompt: 'Does the company have a clear vision and mission related to quality?',
    promptId: 'Apakah perusahaan memiliki visi dan misi yang jelas terkait mutu?',
    description: 'Evaluate leadership commitment and organizational culture. Look for visible quality statements, employee awareness, and management behaviors that demonstrate quality is a priority.',
    evidence: 'Policy documents, communication records, culture surveys, management meeting minutes',
  },
  {
    area: 'Personnel',
  section: 'Training & Personnel Qualification',
    prompt: 'How effectively are role-specific GMP training needs identified and documented?',
    promptId: 'Seberapa efektif kebutuhan pelatihan CPOB berdasarkan peran diidentifikasi dan didokumentasikan?',
  description: 'Review how people are trained, qualified, and kept current for the work they perform.',
  evidence: 'Training matrix, qualification records, effectiveness checks',
  },
  {
    area: 'Documentation',
  section: 'Documentation & Data Integrity',
    prompt: 'How reliably are current, approved procedures available at the point of use?',
    promptId: 'Seberapa andal prosedur yang berlaku dan disetujui tersedia di tempat kerja?',
  description: 'Assess document control, record completion, and good data-management practices.',
  evidence: 'Controlled procedures, batch records, audit-trail review records',
  },
  {
    area: 'Premises & Equipment',
  section: 'Facilities & Equipment',
    prompt: 'How consistently are equipment maintenance and calibration activities completed on schedule?',
    promptId: 'Seberapa konsisten pemeliharaan dan kalibrasi peralatan diselesaikan sesuai jadwal?',
  description: 'Consider whether facilities and equipment remain suitable, maintained, and qualified.',
  evidence: 'Maintenance plans, calibration logs, qualification reports',
  },
  {
    area: 'Production',
  section: 'Deviation Management & CAPA',
    prompt: 'How effectively are deviations investigated and corrective actions verified?',
    promptId: 'Seberapa efektif penyimpangan diselidiki dan tindakan korektif diverifikasi?',
  description: 'Evaluate investigation quality, root-cause analysis, and the effectiveness of corrective actions.',
  evidence: 'Deviation records, root-cause analyses, CAPA effectiveness checks',
  },
];

export const MATURITY_OPTIONS = [
  { level: 1, title: 'Not Available', description: 'Does not exist or not implemented' },
  { level: 2, title: 'Partially Available', description: 'Exists but incomplete or informal' },
  { level: 3, title: 'Available & Documented', description: 'Exists with formal documentation' },
  { level: 4, title: 'Available & Controlled', description: 'Documented and regularly reviewed' },
  { level: 5, title: 'Fully Optimized', description: 'Comprehensive, continuously improved' },
  { level: 'na', title: 'Not Applicable (NA)', description: 'This question does not apply to our organization' },
] as const;

export const GMP_AREAS = [
  { name: 'Vision, Mission, Values & Company Culture', score: 1.0, questions: 4, gap: 'Quality objectives are not consistently communicated.' },
  { name: 'Pharmaceutical Quality System', score: 2.4, questions: 18, gap: 'Management review and quality metrics need formal ownership.' },
  { name: 'Change Control System', score: 2.1, questions: 12, gap: 'Change impact assessments are not consistently documented.' },
  { name: 'CAPA System', score: 2.0, questions: 14, gap: 'Effectiveness checks need defined acceptance criteria.' },
  { name: 'Management Review', score: 3.1, questions: 8, gap: 'Trend review cadence is inconsistent.' },
];

export const ROADMAP_ACTIONS = [
  { area: 'Quality Policy', priority: 'Critical', actions: ['Document current processes', 'Develop formal SOPs', 'Train team on new procedures'] },
  { area: 'Pharmaceutical Quality System', priority: 'High', actions: ['Assign a quality-system owner', 'Define measurable quality objectives', 'Schedule periodic management reviews'] },
  { area: 'Change Control System', priority: 'High', actions: ['Standardize impact assessments', 'Introduce a change approval checklist', 'Review overdue changes monthly'] },
  { area: 'CAPA System', priority: 'Medium', actions: ['Set root-cause analysis guidance', 'Define effectiveness criteria', 'Trend recurring deviations'] },
  { area: 'Management Review', priority: 'Low', actions: ['Create a monthly review dashboard', 'Record decisions and owners', 'Track actions to closure'] },
];

export const RESULT_TABS: { id: ResultsTab; label: string }[] = [
  { id: 'overview', label: '◷  Overview' },
  { id: 'analytics', label: '▥  Analytics' },
  { id: 'benchmark', label: '◎  Benchmark' },
  { id: 'areas', label: '▤  Areas' },
  { id: 'gaps', label: '◇  Gaps' },
  { id: 'roadmap', label: '⚑  Roadmap' },
];

export const LEVELS: MaturityLevel[] = [1, 2, 3, 4, 5];
export const LEVEL_COLORS = ['#ff5b60', '#ff8a35', '#f5bf25', '#18c97a', '#07bcd4'];

export const FEATURE_ICONS = ['▣', '⇩', '▥', '◴', '▱', '⚑'];
export const FEATURE_ACTIONS: Feature[] = ['autoSave', 'export', 'benchmark', 'history', 'notes', 'review'];
