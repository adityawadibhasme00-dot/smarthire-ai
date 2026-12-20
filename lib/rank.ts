import { Candidate } from './candidates';

/* Explainable ranking engine — no black box, no API keys required.
   score = skill match (50) + semantic fit (30) + experience fit (20) */

const ALIASES: Record<string, string> = {
  js: 'JavaScript',
  ts: 'TypeScript',
  nodejs: 'Node.js',
  'node js': 'Node.js',
  reactjs: 'React',
  'react js': 'React',
  nextjs: 'Next.js',
  'next js': 'Next.js',
  ml: 'Machine Learning',
  'artificial intelligence': 'Machine Learning',
  ai: 'Machine Learning',
  postgres: 'PostgreSQL',
  postgresql: 'PostgreSQL',
  rest: 'REST APIs',
  'rest api': 'REST APIs',
  restful: 'REST APIs',
  k8s: 'Kubernetes',
  kubernetes: 'Kubernetes',
  sklearn: 'scikit-learn',
  'scikit learn': 'scikit-learn',
  'ci cd': 'CI/CD',
  cicd: 'CI/CD',
  tailwind: 'Tailwind CSS',
  'tailwindcss': 'Tailwind CSS',
  figma: 'Figma',
  mlops: 'MLOps',
  aws: 'AWS',
  sql: 'SQL'
};

export const SKILL_VOCAB: string[] = [
  'React', 'TypeScript', 'JavaScript', 'Next.js', 'Node.js', 'Python', 'Django',
  'FastAPI', 'PostgreSQL', 'MongoDB', 'Redis', 'AWS', 'Docker', 'Kubernetes',
  'Machine Learning', 'NLP', 'TensorFlow', 'PyTorch', 'scikit-learn', 'Pandas',
  'SQL', 'GraphQL', 'REST APIs', 'System Design', 'CI/CD', 'Testing', 'Figma',
  'UI/UX', 'Tailwind CSS', 'Java', 'Go', 'Kafka', 'MLOps', 'Tableau', 'Statistics',
  'Performance', 'HTML', 'CSS', 'Terraform', 'Prototyping', 'Design Systems'
];

export function canonicalSkill(skill: string): string {
  const key = skill.trim().toLowerCase();
  return ALIASES[key] ?? skill.trim();
}

const STOPWORDS = new Set([
  'a', 'an', 'the', 'and', 'or', 'of', 'to', 'in', 'for', 'with', 'on', 'at', 'by',
  'is', 'are', 'be', 'our', 'you', 'your', 'we', 'will', 'will', 'role', 'team',
  'teams', 'experience', 'experienced', 'years', 'year', 'plus', 'strong', 'good',
  'work', 'working', 'build', 'building', 'products', 'product', 'using', 'use',
  'skills', 'skill', 'knowledge', 'ability', 'including', 'across', 'who', 'can',
  'have', 'has', 'this', 'that', 'into', 'from', 'as', 'it', 'its', 'their', 'they'
]);

function stem(token: string): string {
  if (token.length > 5 && token.endsWith('ing')) return token.slice(0, -3);
  if (token.length > 4 && token.endsWith('ies')) return token.slice(0, -3) + 'y';
  if (token.length > 4 && token.endsWith('s') && !token.endsWith('ss')) return token.slice(0, -1);
  return token;
}

export function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9+#.\s-]/g, ' ')
    .split(/[\s-]+/)
    .map((t) => stem(t.trim()))
    .filter((t) => t.length > 1 && !STOPWORDS.has(t));
}

function termFreq(tokens: string[]): Map<string, number> {
  const map = new Map<string, number>();
  for (const t of tokens) map.set(t, (map.get(t) ?? 0) + 1);
  return map;
}

function cosine(a: Map<string, number>, b: Map<string, number>): number {
  let dot = 0;
  let na = 0;
  let nb = 0;
  a.forEach((v) => { na += v * v; });
  b.forEach((v) => { nb += v * v; });
  if (!na || !nb) return 0;
  a.forEach((v, k) => { dot += v * (b.get(k) ?? 0); });
  return dot / (Math.sqrt(na) * Math.sqrt(nb));
}

export function extractSkills(text: string): string[] {
  const padded = ` ${text.toLowerCase().replace(/[^a-z0-9+#./\s-]/g, ' ')} `;
  const found = new Set<string>();
  for (const skill of SKILL_VOCAB) {
    const needle = ` ${skill.toLowerCase()} `;
    if (padded.includes(needle)) found.add(skill);
    // alias phrases also count
    for (const [alias, canonical] of Object.entries(ALIASES)) {
      if (canonical === skill && padded.includes(` ${alias} `)) found.add(skill);
    }
  }
  return [...found];
}

export interface ScoreBreakdown {
  label: string;
  value: number;
  max: number;
}

export interface RankedCandidate {
  candidate: Candidate;
  score: number;
  breakdown: ScoreBreakdown[];
  matchedSkills: string[];
  missingSkills: string[];
  sharedKeywords: string[];
  reasons: string[];
}

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

export function scoreCandidate(
  candidate: Candidate,
  jdText: string,
  requiredSkills: string[],
  requiredYears: number
): RankedCandidate {
  const candSkills = new Set(candidate.skills.map(canonicalSkill));
  const required = requiredSkills.map(canonicalSkill);
  const matchedSkills = required.filter((s) => candSkills.has(s));
  const missingSkills = required.filter((s) => !candSkills.has(s));

  // Skill match — up to 50 pts
  const skillScore = required.length ? (matchedSkills.length / required.length) * 50 : 0;

  // Semantic fit — cosine over JD vs candidate text, scaled to 30 pts
  const jdTf = termFreq(tokenize(jdText));
  const candText = `${candidate.title} ${candidate.skills.join(' ')} ${candidate.summary} ${candidate.project}`;
  const candTf = termFreq(tokenize(candText));
  const cos = cosine(jdTf, candTf);
  const semanticScore = clamp((cos - 0.08) / 0.5, 0, 1) * 30;

  // Experience fit — up to 20 pts
  const ratio = requiredYears > 0 ? Math.min(candidate.yearsExperience / requiredYears, 1) : 1;
  const expScore = ratio * 20;

  const score = Math.round(skillScore + semanticScore + expScore);

  // Shared keywords (JD terms also present in candidate text), by JD frequency
  const sharedKeywords = [...jdTf.entries()]
    .filter(([token]) => candTf.has(token))
    .sort((x, y) => y[1] - x[1])
    .slice(0, 6)
    .map(([token]) => token);

  const reasons: string[] = [
    `Skill match ${matchedSkills.length}/${required.length}: ${matchedSkills.length ? matchedSkills.join(', ') : 'no required skills matched'}.`,
    missingSkills.length
      ? `Gaps to probe in interview: ${missingSkills.join(', ')}.`
      : 'Covers every required skill in the job description.',
    candidate.yearsExperience >= requiredYears
      ? `${candidate.yearsExperience} yrs experience — meets/exceeds the ${requiredYears} yr bar.`
      : `${candidate.yearsExperience} yrs vs ${requiredYears} yrs required — below the seniority bar, check depth over years.`,
    `Semantic fit ${semanticScore.toFixed(1)}/30 — profile text shares ${sharedKeywords.length ? sharedKeywords.join(', ') : 'few'} keywords with the JD.`
  ];

  return {
    candidate,
    score: clamp(score, 0, 100),
    breakdown: [
      { label: 'Skill match', value: Math.round(skillScore * 10) / 10, max: 50 },
      { label: 'Semantic fit', value: Math.round(semanticScore * 10) / 10, max: 30 },
      { label: 'Experience fit', value: Math.round(expScore * 10) / 10, max: 20 }
    ],
    matchedSkills,
    missingSkills,
    sharedKeywords,
    reasons
  };
}

export function rankCandidates(
  candidates: Candidate[],
  jdText: string,
  fallbackSkills: string[],
  requiredYears: number
): RankedCandidate[] {
  const extracted = extractSkills(jdText);
  const requiredSkills = extracted.length >= 3 ? extracted : fallbackSkills;
  return candidates
    .map((c) => scoreCandidate(c, jdText, requiredSkills, requiredYears))
    .sort((a, b) => b.score - a.score || b.candidate.yearsExperience - a.candidate.yearsExperience);
}
