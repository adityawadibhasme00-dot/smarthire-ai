'use client';

import { CSSProperties, ReactNode, useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

/* 3D tilt on hover — perspective rotateX/rotateY tracking the pointer. */
export function Tilt({
  children,
  className = '',
  intensity = 7,
  style,
}: {
  children: ReactNode;
  className?: string;
  intensity?: number;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  return (
    <div
      ref={ref}
      className={className}
      style={{ transition: 'transform .18s ease-out', transformStyle: 'preserve-3d', ...style }}
      onMouseMove={
        reduce
          ? undefined
          : (e) => {
              const el = ref.current;
              if (!el) return;
              const r = el.getBoundingClientRect();
              const x = (e.clientX - r.left) / r.width;
              const y = (e.clientY - r.top) / r.height;
              el.style.transform = `perspective(900px) rotateX(${((y - 0.5) * -intensity).toFixed(2)}deg) rotateY(${((x - 0.5) * intensity).toFixed(2)}deg)`;
            }
      }
      onMouseLeave={() => {
        if (ref.current) ref.current.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
      }}
    >
      {children}
    </div>
  );
}

/* Scroll parallax — drifts against scroll direction with spring smoothing. */
export function ParallaxY({
  children,
  className = '',
  amount = 24,
  style,
}: {
  children: ReactNode;
  className?: string;
  amount?: number;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const yRaw = useTransform(scrollYProgress, [0, 1], [amount, -amount]);
  const y = useSpring(yRaw, { stiffness: 90, damping: 20, mass: 0.4 });

  return (
    <motion.div ref={ref} className={className} style={reduce ? style : { y, ...style }}>
      {children}
    </motion.div>
  );
}

/* Word-by-word 3D text reveal when scrolled into view. */
export function AnimatedWords({ text, className = '' }: { text: string; className?: string }) {
  const reduce = useReducedMotion();
  if (reduce) return <span className={className}>{text}</span>;
  const words = text.split(' ');
  return (
    <span className={className} aria-label={text}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          className="inline-block"
          initial={{ opacity: 0, y: 22, rotateX: 45 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ delay: i * 0.06, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {word}
          {i < words.length - 1 ? ' ' : ''}
        </motion.span>
      ))}
    </span>
  );
}

/* Animated number count-up when it enters the viewport. */
export function CountUp({ value, className = '' }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, amount: 0.6 });

  const match = value.match(/^([^\d-]*)(-?[\d,]*\.?\d+)(.*)$/);
  const prefix = match?.[1] ?? '';
  const numRaw = match?.[2] ?? '';
  const suffix = match?.[3] ?? '';
  const target = parseFloat(numRaw.replace(/,/g, ''));
  const decimals = numRaw.includes('.') ? numRaw.split('.')[1].length : 0;

  const format = (n: number) =>
    `${prefix}${decimals > 0 ? n.toFixed(decimals) : Math.round(n).toLocaleString('en-US')}${suffix}`;

  const [display, setDisplay] = useState(() => (Number.isNaN(target) ? value : format(0)));

  useEffect(() => {
    if (reduce) {
      setDisplay(value);
      return;
    }
    if (!inView || Number.isNaN(target)) return;
    let raf = 0;
    const start = performance.now();
    const duration = 1100;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(format(target * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // format/target derived from value prop — value is stable per card
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce, value]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}

/* Frame-by-frame growing bars for the top-5 scores (canvas sequence). */
export function FrameBars({ values, labels }: { values: number[]; labels: string[] }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();
  const depsKey = `${values.join(',')}|${labels.join(',')}`;

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    const W = cv.width;
    const H = cv.height;
    const draw = (frame: number) => {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = '#E7DFCE';
      ctx.lineWidth = 1;
      for (let gy = 30; gy <= H - 34; gy += 26) {
        ctx.beginPath();
        ctx.moveTo(12, gy);
        ctx.lineTo(W - 12, gy);
        ctx.stroke();
      }
      const base = H - 34;
      const top = 26;
      const slot = (W - 24) / Math.max(values.length, 1);
      const bw = Math.min(56, slot * 0.55);
      const phase = frame % 180;
      values.forEach((v, i) => {
        const raw = Math.min(1, Math.max(0, (phase - i * 14) / 55));
        const eased = 1 - Math.pow(1 - raw, 3);
        const h = (base - top) * (v / 100) * eased;
        const x = 12 + i * slot + (slot - bw) / 2;
        ctx.fillStyle = v >= 80 ? '#DB2777' : v >= 55 ? '#D97706' : '#C1272D';
        ctx.fillRect(x, base - h, bw, h);
        ctx.font = '11px monospace';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#6B6459';
        ctx.fillText(labels[i] ?? '', x + bw / 2, H - 16);
        ctx.fillStyle = '#141210';
        ctx.fillText(String(v), x + bw / 2, base - h - 6);
      });
      ctx.fillStyle = '#6B6459';
      ctx.font = '11px monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`FRAME ${String(frame).padStart(4, '0')}`, 12, 16);
    };
    if (reduce) {
      draw(179);
      return;
    }
    let frame = 0;
    // Interval driver (not rAF) so frames advance even in occluded browsers.
    const timer = setInterval(() => {
      frame += 1;
      draw(frame);
    }, 33);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [depsKey, reduce]);

  return (
    <canvas
      ref={canvasRef}
      width={560}
      height={180}
      className="mt-3 w-full"
      role="img"
      aria-label="Frame-by-frame animated top five score bars"
    />
  );
}
