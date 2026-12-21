'use client';

import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  Award,
  Briefcase,
  Download,
  FileText,
  Plus,
  Search,
  Target,
  Users,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { AnimatedWords, CountUp, FrameBars, ParallaxY, Tilt } from '@/components/Effects';
import { Candidate, JOB_PRESETS, SEED_CANDIDATES } from '@/lib/candidates';
import {
  canonicalSkill,
  extractSkills,
  rankCandidates,
  RankedCandidate,
} from '@/lib/rank';
import { BreakdownChart, ScoreDistribution, ShortlistFunnel, tierColor } from '@/components/ScoreCharts';

function tierLabel(score: number): string {
  if (score >= 80) return 'STRONG MATCH';
  if (score >= 55) return 'BORDERLINE';
  return 'WEAK FIT';
}

export default function HomePage() {
  const [presetId, setPresetId] = useState(JOB_PRESETS[0].id);
  const [jdText, setJdText] = useState(JOB_PRESETS[0].description);
  const [minScore, setMinScore] = useState(0);
  const [skillQuery, setSkillQuery] = useState('');
  const [selectedId, setSelectedId] = useState('');
  const [added, setAdded] = useState<Candidate[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [formName, setFormName] = useState('');
  const [formTitle, setFormTitle] = useState('');
  const [formYears, setFormYears] = useState('2');
  const [formSkills, setFormSkills] = useState('');
  const [formSummary, setFormSummary] = useState('');

  const preset = JOB_PRESETS.find((p) => p.id === presetId) ?? JOB_PRESETS[0];
  const pool = useMemo(() => [...SEED_CANDIDATES, ...added], [added]);

  const rankedAll = useMemo<RankedCandidate[]>(
    () => rankCandidates(pool, jdText, preset.requiredSkills, preset.requiredYears),
    [pool, jdText, preset]
  );

  const requiredSkills = useMemo(() => {
    const extracted = extractSkills(jdText);
    return extracted.length >= 3 ? extracted : preset.requiredSkills;
  }, [jdText, preset]);

  useEffect(() => {
    if (rankedAll[0]) setSelectedId(rankedAll[0].candidate.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [jdText, presetId]);

  const visible = useMemo(() => {
    const q = skillQuery.trim().toLowerCase();
    return rankedAll.filter((r) => {
      if (r.score < minScore) return false;
      if (!q) return true;
      const canon = canonicalSkill(skillQuery).toLowerCase();
      return (
        r.candidate.skills.some((s) => s.toLowerCase().includes(q) || canonicalSkill(s).toLowerCase() === canon) ||
        r.candidate.name.toLowerCase().includes(q)
      );
    });
  }, [rankedAll, minScore, skillQuery]);

  const selected = rankedAll.find((r) => r.candidate.id === selectedId) ?? rankedAll[0];

  const avgScore = rankedAll.length
    ? (rankedAll.reduce((sum, r) => sum + r.score, 0) / rankedAll.length).toFixed(1)
    : '0';
  const shortlisted = rankedAll.filter((r) => r.score >= 75).length;
  const topCandidate = rankedAll[0];

  function selectPreset(id: string) {
    const next = JOB_PRESETS.find((p) => p.id === id);
    if (!next) return;
    setPresetId(id);
    setJdText(next.description);
  }

  function exportCsv() {
    const header = 'rank,name,title,location,score,matched_skills,missing_skills';
    const lines = visible.map((r, i) => {
      const cells = [
        String(i + 1),
        r.candidate.name,
        r.candidate.title,
        r.candidate.location,
        String(r.score),
        r.matchedSkills.join('; '),
        r.missingSkills.join('; '),
      ];
      return cells.map((c) => `"${c.replace(/"/g, '""')}"`).join(',');
    });
    const blob = new Blob([[header, ...lines].join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'smarthire-ranked-candidates.csv';
    link.click();
    URL.revokeObjectURL(url);
  }

  function handleAddCandidate(event: FormEvent) {
    event.preventDefault();
    if (!formName.trim()) return;
    const candidate: Candidate = {
      id: `custom-${Date.now()}`,
      name: formName.trim(),
      title: formTitle.trim() || 'Candidate',
      location: 'Added via SmartHire UI',
      yearsExperience: Math.max(0, Number(formYears) || 0),
      skills: formSkills.split(',').map((s) => canonicalSkill(s)).filter(Boolean),
      education: '—',
      summary: formSummary.trim() || 'Candidate added manually for ranking against the current job description.',
      project: 'Added via SmartHire UI'
    };
    setAdded((current) => [...current, candidate]);
    setSelectedId(candidate.id);
    setShowAddForm(false);
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-[1500px] flex-col">
      {/* Top bar */}
      <header className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-primary bg-white px-5 py-4 md:px-8">
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center bg-primary font-mono text-lg font-bold text-black">
            SH
          </div>
          <div>
            <p className="font-display text-xl font-extrabold uppercase leading-none text-stone-900">
              SmartHire AI
            </p>
            <p className="mt-1 font-mono text-[11px] tracking-[0.2em] text-stone-500">
              CANDIDATE RANKING ENGINE
            </p>
          </div>
        </div>
        <p className="hidden font-mono text-xs tracking-[0.2em] text-stone-500 md:block">
          REDROB HACKATHON · EXPLAINABLE AI RANKING
        </p>
      </header>

      <div className="flex flex-col gap-6 p-5 md:p-8">
        {/* Hero + stats */}
        <ParallaxY amount={10}><Tilt intensity={3} className="border-2 border-primary/60 bg-white p-6 hard-shadow md:p-8">
          <h1 className="max-w-4xl text-4xl font-extrabold text-stone-900 md:text-6xl">
            <AnimatedWords text="Rank candidates against any job description" />
          </h1>
          <p className="mt-4 max-w-3xl text-base text-stone-600 md:text-lg">
            Paste a JD, pick a preset, and SmartHire scores every candidate with a transparent
            formula — skill match, semantic fit and experience fit — then shows exactly why each
            score happened.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div className="border border-stone-300/60 bg-black/5 p-5">
              <p className="flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.2em] text-primary">
                <Users className="h-4 w-4" /> CANDIDATES RANKED
              </p>
              <p className="stat-num mt-2 text-4xl font-bold text-stone-900"><CountUp value={String(pool.length)} /></p>
            </div>
            <div className="border border-stone-300/60 bg-black/5 p-5">
              <p className="flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.2em] text-primary">
                <Target className="h-4 w-4" /> AVERAGE SCORE
              </p>
              <p className="stat-num mt-2 text-4xl font-bold text-stone-900"><CountUp value={avgScore} /></p>
            </div>
            <div className="border border-stone-300/60 bg-black/5 p-5">
              <p className="flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.2em] text-primary">
                <Award className="h-4 w-4" /> TOP MATCH
              </p>
              <p className="mt-2 text-xl font-bold text-stone-900">
                {topCandidate ? topCandidate.candidate.name : '—'}
              </p>
              <p className="stat-num text-sm text-stone-500">
                {topCandidate ? `${topCandidate.score} / 100 · ${tierLabel(topCandidate.score)}` : ''}
              </p>
            </div>
            <div className="border border-stone-300/60 bg-black/5 p-5">
              <p className="flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.2em] text-primary">
                <Briefcase className="h-4 w-4" /> SHORTLIST 75+
              </p>
              <p className="stat-num mt-2 text-4xl font-bold text-stone-900"><CountUp value={String(shortlisted)} /></p>
            </div>
          </div>
          <div className="mt-6 border border-stone-300 bg-white p-4">
            <p className="font-mono text-[11px] font-bold tracking-[0.25em] text-[#DB2777]">FRAME-BY-FRAME · TOP 5 SCORES</p>
            <FrameBars values={rankedAll.slice(0, 5).map((r) => r.score)} labels={rankedAll.slice(0, 5).map((r) => r.candidate.name.split(' ')[0])} />
          </div>
        </Tilt></ParallaxY>

        <div className="grid items-start gap-6 lg:grid-cols-[380px_1fr]">
          {/* Left: JD console */}
          <aside className="space-y-5 lg:sticky lg:top-5">
            <section className="border border-stone-300/70 bg-white p-5">
              <p className="font-mono text-[11px] font-bold tracking-[0.25em] text-primary">
                01 · JOB DESCRIPTION
              </p>
              <div className="mt-4 grid gap-2">
                {JOB_PRESETS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => selectPreset(p.id)}
                    className={`border p-3 text-left transition ${
                      p.id === presetId
                        ? 'border-primary bg-primary font-bold text-black'
                        : 'border-stone-300/60 bg-black/5 text-stone-800 hover:border-primary/60'
                    }`}
                  >
                    <span className="block text-sm">{p.title}</span>
                    <span
                      className={`mt-1 block font-mono text-[11px] ${
                        p.id === presetId ? 'text-black/70' : 'text-stone-500'
                      }`}
                    >
                      {p.requiredYears}Y+ · {p.requiredSkills.join(' · ')}
                    </span>
                  </button>
                ))}
              </div>

              <label htmlFor="jd-text" className="mt-5 block text-sm font-semibold text-stone-800">
                Job description text
              </label>
              <textarea
                id="jd-text"
                rows={9}
                value={jdText}
                onChange={(e) => setJdText(e.target.value)}
                className="mt-2 w-full resize-y border border-stone-300/70 bg-black/5 p-3 text-sm leading-relaxed text-stone-900 outline-none focus:border-primary"
              />

              <p className="mt-5 font-mono text-[11px] font-bold tracking-[0.2em] text-stone-500">
                REQUIRED SKILLS EXTRACTED ({requiredSkills.length})
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {requiredSkills.map((s) => (
                  <span
                    key={s}
                    className="border border-primary/50 bg-primary/10 px-2 py-1 text-xs font-semibold text-[#DB2777]"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <label htmlFor="min-score" className="mt-6 block text-sm font-semibold text-stone-800">
                Minimum score <span className="stat-num text-primary">{minScore}+</span>
              </label>
              <input
                id="min-score"
                type="range"
                min={0}
                max={90}
                step={5}
                value={minScore}
                onChange={(e) => setMinScore(Number(e.target.value))}
                className="mt-2 w-full"
              />

              <label htmlFor="skill-filter" className="mt-5 block text-sm font-semibold text-stone-800">
                Filter by skill or name
              </label>
              <div className="relative mt-2">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-500" />
                <input
                  id="skill-filter"
                  type="text"
                  value={skillQuery}
                  onChange={(e) => setSkillQuery(e.target.value)}
                  placeholder="e.g. React, Docker, Divya"
                  className="w-full border border-stone-300/70 bg-black/5 py-2.5 pl-9 pr-3 text-sm text-stone-900 outline-none focus:border-primary"
                />
              </div>

              <div className="mt-6 grid gap-2">
                <button
                  type="button"
                  onClick={exportCsv}
                  className="flex items-center justify-center gap-2 bg-primary px-4 py-3 font-bold text-black transition hover:brightness-110"
                >
                  <Download className="h-4 w-4" /> Export ranked list (CSV)
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddForm((v) => !v)}
                  className="flex items-center justify-center gap-2 border border-stone-500 px-4 py-3 font-semibold text-stone-900 transition hover:bg-white"
                >
                  <Plus className="h-4 w-4" /> Add a candidate
                </button>
              </div>

              {showAddForm && (
                <form onSubmit={handleAddCandidate} className="mt-5 space-y-3 border border-stone-300/60 bg-black/5 p-4">
                  <p className="font-mono text-[11px] font-bold tracking-[0.2em] text-primary">
                    NEW CANDIDATE
                  </p>
                  <div>
                    <label htmlFor="cand-name" className="block text-xs font-semibold text-stone-600">Name *</label>
                    <input id="cand-name" required value={formName} onChange={(e) => setFormName(e.target.value)} className="mt-1 w-full border border-stone-300/70 bg-black/5 px-3 py-2 text-sm outline-none focus:border-primary" />
                  </div>
                  <div>
                    <label htmlFor="cand-title" className="block text-xs font-semibold text-stone-600">Current title</label>
                    <input id="cand-title" value={formTitle} onChange={(e) => setFormTitle(e.target.value)} className="mt-1 w-full border border-stone-300/70 bg-black/5 px-3 py-2 text-sm outline-none focus:border-primary" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="cand-years" className="block text-xs font-semibold text-stone-600">Years exp.</label>
                      <input id="cand-years" type="number" step="0.5" min="0" value={formYears} onChange={(e) => setFormYears(e.target.value)} className="mt-1 w-full border border-stone-300/70 bg-black/5 px-3 py-2 text-sm outline-none focus:border-primary" />
                    </div>
                    <div>
                      <label htmlFor="cand-skills" className="block text-xs font-semibold text-stone-600">Skills (comma separated)</label>
                      <input id="cand-skills" value={formSkills} onChange={(e) => setFormSkills(e.target.value)} placeholder="React, TypeScript" className="mt-1 w-full border border-stone-300/70 bg-black/5 px-3 py-2 text-sm outline-none focus:border-primary" />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="cand-summary" className="block text-xs font-semibold text-stone-600">Summary</label>
                    <textarea id="cand-summary" rows={3} value={formSummary} onChange={(e) => setFormSummary(e.target.value)} className="mt-1 w-full border border-stone-300/70 bg-black/5 px-3 py-2 text-sm outline-none focus:border-primary" />
                  </div>
                  <button type="submit" className="w-full bg-primary px-4 py-2.5 font-bold text-black transition hover:brightness-110">
                    Rank this candidate
                  </button>
                </form>
              )}
            </section>

            <section className="border border-stone-300/70 bg-white p-5">
              <p className="flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.25em] text-primary">
                <FileText className="h-4 w-4" /> HOW SCORING WORKS
              </p>
              <ul className="mt-3 space-y-2 text-sm text-stone-600">
                <li><span className="stat-num text-stone-900">50</span> pts — required-skill match</li>
                <li><span className="stat-num text-stone-900">30</span> pts — semantic JD/profile fit (cosine)</li>
                <li><span className="stat-num text-stone-900">20</span> pts — experience vs required years</li>
              </ul>
              <p className="mt-3 text-xs leading-relaxed text-stone-500">
                Every score is explainable below — matched skills, gaps, and the exact point
                breakdown. No black box, no API key needed.
              </p>
            </section>
          </aside>

          {/* Right: graphs + ranking + detail */}
          <div className="space-y-6">
            <div className="grid gap-6 xl:grid-cols-2">
              <ScoreDistribution ranked={rankedAll} />
              <ShortlistFunnel ranked={rankedAll} />
            </div>

            <section className="border border-stone-300/70 bg-white p-5 md:p-6">
              <p className="font-mono text-[11px] font-bold tracking-[0.25em] text-primary">
                02 · RANKED CANDIDATES ({visible.length} SHOWN)
              </p>
              {visible.length === 0 ? (
                <div className="mt-4 border border-stone-300/60 bg-black/5 p-6 text-stone-600">
                  No candidate clears {minScore}+ under the current filter. Lower the minimum
                  score or clear the skill filter.
                </div>
              ) : (
                <ul className="mt-4 divide-y divide-stone-300/60 border border-stone-300/60">
                  {visible.map((r, i) => {
                    const isSelected = selected?.candidate.id === r.candidate.id;
                    return (
                      <motion.li key={r.candidate.id} initial={{ opacity: 0, x: -28 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04, duration: 0.45, ease: 'easeOut' }}>
                        <button
                          type="button"
                          onClick={() => setSelectedId(r.candidate.id)}
                          aria-pressed={isSelected}
                          className={`flex w-full flex-wrap items-center gap-4 p-4 text-left transition ${
                            isSelected ? 'border-l-4 border-primary bg-primary/10' : 'border-l-4 border-transparent hover:bg-black/5'
                          }`}
                        >
                          <span className="stat-num w-10 text-2xl font-bold text-stone-500">
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          <span className="min-w-[180px] flex-1">
                            <span className="block font-semibold text-stone-900">{r.candidate.name}</span>
                            <span className="block text-sm text-stone-500">
                              {r.candidate.title} · {r.candidate.location} · {r.candidate.yearsExperience}y
                            </span>
                            <span className="mt-1 block text-xs text-[#DB2777]">
                              {r.matchedSkills.length}/{requiredSkills.length} required skills matched
                            </span>
                          </span>
                          <span className="flex items-center gap-3">
                            <span className="hidden h-3 w-28 bg-stone-200 sm:block" aria-hidden="true">
                              <span className="block h-full" style={{ width: `${r.score}%`, backgroundColor: tierColor(r.score) }} />
                            </span>
                            <span className="stat-num text-3xl font-bold" style={{ color: tierColor(r.score) }}>
                              {r.score}
                            </span>
                          </span>
                        </button>
                      </motion.li>
                    );
                  })}
                </ul>
              )}
            </section>

            {selected && (
              <Tilt intensity={3} className="border-2 border-primary/60 bg-white p-5 md:p-6">
                <p className="font-mono text-[11px] font-bold tracking-[0.25em] text-primary">
                  03 · SELECTED CANDIDATE
                </p>
                <div className="mt-3 flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h2 className="text-3xl font-extrabold normal-case text-stone-900" style={{ textTransform: 'none' }}>
                      {selected.candidate.name}
                    </h2>
                    <p className="mt-1 font-mono text-xs tracking-wider text-stone-500">
                      {selected.candidate.title.toUpperCase()} · {selected.candidate.location.toUpperCase()} · {selected.candidate.yearsExperience}Y EXP
                    </p>
                    <p className="mt-1 text-sm text-stone-500">{selected.candidate.education}</p>
                  </div>
                  <div className="text-right">
                    <p className="stat-num text-5xl font-bold" style={{ color: tierColor(selected.score) }}>
                      {selected.score}
                    </p>
                    <p className="font-mono text-[11px] font-bold tracking-[0.2em]" style={{ color: tierColor(selected.score) }}>
                      {tierLabel(selected.score)}
                    </p>
                  </div>
                </div>

                <p className="mt-4 leading-relaxed text-stone-800">{selected.candidate.summary}</p>
                <p className="mt-3 border-l-4 border-primary bg-black/5 p-3 text-sm text-stone-800">
                  <span className="font-mono text-[11px] font-bold tracking-[0.2em] text-primary">KEY PROJECT — </span>
                  {selected.candidate.project}
                </p>

                <div className="mt-6 grid gap-6 xl:grid-cols-2">
                  <BreakdownChart ranked={selected} />
                  <div className="space-y-5">
                    <div>
                      <p className="font-mono text-[11px] font-bold tracking-[0.2em] text-primary">
                        MATCHED SKILLS ({selected.matchedSkills.length})
                      </p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {selected.matchedSkills.length ? (
                          selected.matchedSkills.map((s) => (
                            <span key={s} className="border border-primary/60 bg-primary/10 px-2 py-1 text-xs font-semibold text-[#DB2777]">
                              {s}
                            </span>
                          ))
                        ) : (
                          <span className="text-sm text-stone-500">None of the required skills.</span>
                        )}
                      </div>
                    </div>
                    <div>
                      <p className="font-mono text-[11px] font-bold tracking-[0.2em] text-[#DB2777]">
                        GAPS ({selected.missingSkills.length})
                      </p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {selected.missingSkills.length ? (
                          selected.missingSkills.map((s) => (
                            <span key={s} className="border border-danger px-2 py-1 text-xs font-semibold text-[#DB2777]">
                              {s}
                            </span>
                          ))
                        ) : (
                          <span className="text-sm text-stone-600">No gaps — full required-skill coverage.</span>
                        )}
                      </div>
                    </div>
                    <div>
                      <p className="font-mono text-[11px] font-bold tracking-[0.2em] text-primary">
                        WHY THIS SCORE
                      </p>
                      <ul className="mt-2 space-y-2">
                        {selected.reasons.map((reason) => (
                          <li key={reason} className="flex gap-2 text-sm leading-relaxed text-stone-800">
                            <span className="mt-2 block h-2 w-2 shrink-0 bg-primary" aria-hidden="true" />
                            <span>{reason}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </Tilt>
            )}
          </div>
        </div>

        <footer className="border border-stone-300/70 bg-white p-4 font-mono text-[11px] leading-relaxed tracking-wider text-stone-500">
          SMARTHIRE AI · SCORING = SKILL 50 + SEMANTIC 30 + EXPERIENCE 20 · BUILT FOR THE REDROB
          HACKATHON BY ADITYA RAJKUMAR WADIBHASME
        </footer>
      </div>
    </main>
  );
}
