'use client';

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { RankedCandidate } from '@/lib/rank';

/* Sharp graph system: square bars (radius 0), square tooltips,
   solid orange / amber / brick-red tiers. No soft area fills. */
const PRIMARY = '#ff4d00';
const SECONDARY = '#eaaa00';
const DANGER = '#c1272d';
const PAPER = '#e8e0d0';
const GRID = '#2a251f';
const AXIS = '#a79c8a';

const TOOLTIP_STYLE = {
  background: '#141210',
  border: '1px solid #ff4d00',
  borderRadius: 0,
  color: '#f2ede3',
  fontFamily: "'JetBrains Mono', monospace",
  fontSize: 12,
} as const;

export function tierColor(score: number): string {
  if (score >= 80) return PRIMARY;
  if (score >= 55) return SECONDARY;
  return DANGER;
}

function Panel({
  kicker,
  title,
  children,
  summary,
}: {
  kicker: string;
  title: string;
  children: React.ReactNode;
  summary: string;
}) {
  return (
    <section className="border border-stone-700/70 bg-[#121110] p-5 md:p-6" aria-label={`${title}. ${summary}`}>
      <p className="font-mono text-[11px] font-bold tracking-[0.25em] text-primary">{kicker}</p>
      <h3 className="mt-1 text-xl font-bold uppercase text-[#f2ede3]">{title}</h3>
      <div className="mt-4 h-64" role="img" aria-label={summary}>
        {children}
      </div>
      <p className="sr-only">Graph data — {summary}</p>
    </section>
  );
}

export function ScoreDistribution({ ranked }: { ranked: RankedCandidate[] }) {
  const data = ranked.map((r) => ({
    name: r.candidate.name.split(' ')[0],
    fullName: r.candidate.name,
    score: r.score,
  }));
  return (
    <Panel
      kicker="GRAPH · SCORE DISTRIBUTION"
      title="Every candidate score"
      summary={data.map((d) => `${d.fullName} ${d.score}`).join(', ')}
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, bottom: 8, left: -12 }}>
          <CartesianGrid stroke={GRID} vertical={false} />
          <XAxis
            dataKey="name"
            stroke={AXIS}
            fontSize={11}
            tickLine={false}
            axisLine={{ stroke: '#3a352e' }}
            interval={0}
            angle={-24}
            textAnchor="end"
            height={52}
          />
          <YAxis stroke={AXIS} fontSize={12} tickLine={false} axisLine={false} domain={[0, 100]} />
          <Tooltip
            contentStyle={TOOLTIP_STYLE}
            cursor={{ fill: 'rgba(255,255,255,0.04)' }}
            formatter={(value: any, _name: any, props: any) => [
              `${value} / 100`,
              props?.payload?.fullName ?? 'Score',
            ]}
          />
          <Bar name="Match score" dataKey="score" radius={[0, 0, 0, 0]} barSize={26}>
            {data.map((d) => (
              <Cell key={d.fullName} fill={tierColor(d.score)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </Panel>
  );
}

export function ShortlistFunnel({ ranked }: { ranked: RankedCandidate[] }) {
  const thresholds = [90, 80, 70, 60, 50];
  const data = thresholds.map((t) => ({
    name: `${t}+`,
    candidates: ranked.filter((r) => r.score >= t).length,
  }));
  return (
    <Panel
      kicker="GRAPH · SHORTLIST FUNNEL"
      title="Candidates above bar"
      summary={data.map((d) => `${d.name}: ${d.candidates}`).join(', ')}
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, bottom: 8, left: -18 }}>
          <CartesianGrid stroke={GRID} vertical={false} />
          <XAxis dataKey="name" stroke={AXIS} fontSize={12} tickLine={false} axisLine={{ stroke: '#3a352e' }} />
          <YAxis stroke={AXIS} fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
          <Tooltip contentStyle={TOOLTIP_STYLE} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
          <Bar name="Candidates" dataKey="candidates" radius={[0, 0, 0, 0]} barSize={44}>
            {data.map((d, i) => (
              <Cell key={d.name} fill={i === 0 ? DANGER : i === 1 ? PRIMARY : i === 2 ? SECONDARY : PAPER} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </Panel>
  );
}

export function BreakdownChart({ ranked }: { ranked: RankedCandidate }) {
  const data = ranked.breakdown.map((b) => ({ name: b.label, value: b.value, max: b.max }));
  const colors = [PRIMARY, SECONDARY, PAPER];
  return (
    <Panel
      kicker="GRAPH · SCORE BREAKDOWN"
      title={`${ranked.candidate.name.split(' ')[0]} — why this score`}
      summary={data.map((d) => `${d.name} ${d.value}/${d.max}`).join(', ')}
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ top: 4, right: 24, bottom: 4, left: 8 }}>
          <CartesianGrid stroke={GRID} horizontal={false} />
          <XAxis type="number" domain={[0, 50]} stroke={AXIS} fontSize={12} tickLine={false} axisLine={false} />
          <YAxis
            type="category"
            dataKey="name"
            stroke={AXIS}
            fontSize={12}
            tickLine={false}
            axisLine={false}
            width={110}
          />
          <Tooltip
            contentStyle={TOOLTIP_STYLE}
            cursor={{ fill: 'rgba(255,255,255,0.04)' }}
            formatter={(value: any, name: any, props: any) => [
              `${value} / ${props?.payload?.max ?? ''}`,
              name,
            ]}
          />
          <Bar name="Points" dataKey="value" radius={[0, 0, 0, 0]} barSize={26}>
            {data.map((d, i) => (
              <Cell key={d.name} fill={colors[i % colors.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </Panel>
  );
}
