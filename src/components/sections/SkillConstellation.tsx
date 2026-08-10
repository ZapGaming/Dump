"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { skillGroups, skills, type SkillGroup } from "@/content/site";

type Node = {
  name: string;
  group: SkillGroup;
  level: number;
  x: number;
  y: number;
  r: number;
};

/**
 * Skills laid out as an orbital map. Distance from centre is inverse to
 * proficiency — the things I'm strongest at sit closest to the core.
 * Hovering a node lights up everything in its discipline.
 */
export function SkillConstellation() {
  const [hover, setHover] = useState<string | null>(null);
  const [focusGroup, setFocusGroup] = useState<SkillGroup | null>(null);

  const nodes = useMemo<Node[]>(() => {
    const groups = Object.keys(skillGroups) as SkillGroup[];

    // Seed: each discipline owns an angular sector, strongest skills orbit
    // tightest. Sectors keep same-colour nodes together.
    const seeded = skills.map((s) => {
      const gi = groups.indexOf(s.group);
      const inGroup = skills.filter((k) => k.group === s.group);
      const j = inGroup.indexOf(s);
      const sector = (Math.PI * 2) / groups.length;
      const angle =
        gi * sector + sector * ((j + 0.5) / inGroup.length) - Math.PI / 2;
      const radius = 13 + (1 - s.level) * 30;
      return {
        name: s.name,
        group: s.group,
        level: s.level,
        x: 50 + Math.cos(angle) * radius,
        y: 50 + Math.sin(angle) * radius,
        r: 4 + s.level * 7,
      };
    });

    // Relax: push overlapping nodes apart so labels never collide. Deterministic,
    // so server and client agree and the layout is stable between renders.
    const MIN_DIST = 17;
    for (let pass = 0; pass < 90; pass++) {
      for (let i = 0; i < seeded.length; i++) {
        for (let k = i + 1; k < seeded.length; k++) {
          const a = seeded[i];
          const b = seeded[k];
          let dx = b.x - a.x;
          let dy = (b.y - a.y) * 1.9; // labels are wide and short — bias vertically
          let d = Math.hypot(dx, dy);
          if (d === 0) {
            dx = 0.1;
            dy = 0.1;
            d = 0.14;
          }
          if (d < MIN_DIST) {
            const push = ((MIN_DIST - d) / d) * 0.5;
            a.x -= dx * push * 0.5;
            a.y -= (dy / 1.9) * push * 0.5;
            b.x += dx * push * 0.5;
            b.y += (dy / 1.9) * push * 0.5;
          }
        }
      }
    }

    // Relaxation drifts the cloud off-centre and can overflow the card, so
    // fit the final bounding box back into the frame with a uniform scale.
    const xs = seeded.map((n) => n.x);
    const ys = seeded.map((n) => n.y);
    const minX = Math.min(...xs);
    const maxX = Math.max(...xs);
    const minY = Math.min(...ys);
    const maxY = Math.max(...ys);
    const scale = Math.min(
      76 / Math.max(1, maxX - minX),
      72 / Math.max(1, maxY - minY),
      2.0,
    );
    const cx = (minX + maxX) / 2;
    const cy = (minY + maxY) / 2;
    for (const n of seeded) {
      n.x = 50 + (n.x - cx) * scale;
      n.y = 50 + (n.y - cy) * scale;
    }

    return seeded;
  }, []);

  const links = useMemo(() => {
    // Connect every node to the next node sharing its group — cheap, and it
    // reads as a real constellation rather than a random web.
    const out: { a: Node; b: Node; group: SkillGroup }[] = [];
    (Object.keys(skillGroups) as SkillGroup[]).forEach((g) => {
      const inGroup = nodes.filter((n) => n.group === g);
      for (let i = 0; i < inGroup.length - 1; i++) {
        out.push({ a: inGroup[i], b: inGroup[i + 1], group: g });
      }
    });
    return out;
  }, [nodes]);

  const activeGroup = hover
    ? nodes.find((n) => n.name === hover)?.group ?? null
    : focusGroup;

  return (
    <div className="w-full">
      {/* Legend / group filter */}
      <div className="mb-5 flex flex-wrap gap-2">
        {(Object.keys(skillGroups) as SkillGroup[]).map((g) => {
          const on = focusGroup === g;
          return (
            <button
              key={g}
              type="button"
              onClick={() => setFocusGroup(on ? null : g)}
              aria-pressed={on}
              className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-[0.72rem] font-medium transition-all ${
                on
                  ? "bg-white/14 ring-1 ring-inset ring-white/30"
                  : "bg-white/[0.04] ring-1 ring-inset ring-white/10 hover:bg-white/10"
              }`}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ background: skillGroups[g], boxShadow: `0 0 10px ${skillGroups[g]}` }}
              />
              {g}
            </button>
          );
        })}
      </div>

      <div className="glass glass-rim relative aspect-square w-full overflow-hidden rounded-3xl bg-void/55">
        {/* Concentric guide rings */}
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
          {[14, 26, 38].map((r) => (
            <circle
              key={r}
              cx="50"
              cy="50"
              r={r}
              fill="none"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="0.2"
              strokeDasharray="1 2"
            />
          ))}

          {links.map((l, i) => {
            const dim = activeGroup !== null && l.group !== activeGroup;
            return (
              <motion.line
                key={i}
                x1={l.a.x}
                y1={l.a.y}
                x2={l.b.x}
                y2={l.b.y}
                stroke={skillGroups[l.group]}
                strokeWidth={dim ? 0.12 : 0.32}
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: dim ? 0.1 : 0.5 }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, delay: 0.15 + i * 0.04, ease: "easeOut" }}
                animate={{ opacity: dim ? 0.1 : 0.5, strokeWidth: dim ? 0.12 : 0.32 }}
              />
            );
          })}

          {/* Core */}
          <circle cx="50" cy="50" r="2.4" fill="url(#coreGrad)" />
          <defs>
            <radialGradient id="coreGrad">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#a78bfa" />
            </radialGradient>
          </defs>
        </svg>

        {/* Nodes as DOM so they can carry real, selectable labels */}
        {nodes.map((n, i) => {
          const dim = activeGroup !== null && n.group !== activeGroup;
          const isHover = hover === n.name;
          return (
            <motion.button
              key={n.name}
              type="button"
              onMouseEnter={() => setHover(n.name)}
              onMouseLeave={() => setHover(null)}
              onFocus={() => setHover(n.name)}
              onBlur={() => setHover(null)}
              className="absolute -translate-x-1/2 -translate-y-1/2 cursor-default"
              style={{ left: `${n.x}%`, top: `${n.y}%` }}
              initial={{ opacity: 0, scale: 0.3 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: 0.2 + i * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              animate={{ opacity: dim ? 0.28 : 1 }}
            >
              <span className="relative flex flex-col items-center gap-1.5">
                <span
                  className="block rounded-full transition-all duration-300"
                  style={{
                    width: `${n.r * (isHover ? 1.7 : 1)}px`,
                    height: `${n.r * (isHover ? 1.7 : 1)}px`,
                    background: skillGroups[n.group],
                    boxShadow: `0 0 ${isHover ? 26 : 12}px ${skillGroups[n.group]}`,
                  }}
                />
                <span
                  className={`pointer-events-none whitespace-nowrap font-mono text-[0.55rem] tracking-wider transition-all sm:text-[0.62rem] ${
                    isHover ? "text-white" : "text-haze/70"
                  }`}
                >
                  {n.name}
                </span>
                {isHover && (
                  <motion.span
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="pointer-events-none absolute -bottom-4 font-mono text-[0.52rem] tracking-widest text-white/80"
                  >
                    {Math.round(n.level * 100)}%
                  </motion.span>
                )}
              </span>
            </motion.button>
          );
        })}
      </div>

      <p className="mt-4 text-center font-mono text-[0.6rem] tracking-[0.2em] text-haze/50">
        DISTANCE FROM CORE = INVERSE PROFICIENCY · HOVER TO ISOLATE
      </p>
    </div>
  );
}
