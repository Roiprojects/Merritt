'use client';

import { useEffect, useState } from 'react';

const BASE_NODES = [
  { id: 0, cx: 80, cy: 72, r: 28, ampX: 10, ampY: 9, speed: 0.45, phase: 0.0 },
  { id: 1, cx: 200, cy: 160, r: 38, ampX: 0, ampY: 0, speed: 0, phase: 0, fixed: true },
  { id: 2, cx: 315, cy: 48, r: 22, ampX: 11, ampY: 9, speed: 0.5, phase: 1.7 },
  { id: 3, cx: 48, cy: 272, r: 18, ampX: 9, ampY: 11, speed: 0.42, phase: 3.1 },
  { id: 4, cx: 338, cy: 278, r: 32, ampX: 10, ampY: 10, speed: 0.38, phase: 4.4 },
  { id: 5, cx: 116, cy: 348, r: 25, ampX: 8, ampY: 9, speed: 0.46, phase: 1.2 },
  { id: 6, cx: 312, cy: 416, r: 15, ampX: 11, ampY: 8, speed: 0.52, phase: 5.0 },
];

const EDGES = [
  { from: 0, to: 1 },
  { from: 2, to: 1 },
  { from: 3, to: 1 },
  { from: 1, to: 4 },
  { from: 5, to: 6 },
];

export default function NetworkGraphic() {
  const [nodes, setNodes] = useState(BASE_NODES);

  useEffect(() => {
    let rafId;
    const start = performance.now();

    const tick = (now) => {
      const t = (now - start) / 1000;
      const updated = BASE_NODES.map((n) => {
        if (n.fixed) return n;
        return {
          ...n,
          cx: n.cx + Math.sin(t * n.speed + n.phase) * n.ampX,
          cy: n.cy + Math.cos(t * n.speed * 0.85 + n.phase * 1.2) * n.ampY,
        };
      });
      setNodes(updated);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <svg
      className="network-svg"
      viewBox="0 0 420 460"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Global Connection Network"
    >
      {/* Solid Connectors (#80C4EF) */}
      {EDGES.map((edge, idx) => {
        const a = nodes[edge.from];
        const b = nodes[edge.to];
        return (
          <line
            key={`edge-${idx}`}
            x1={a.cx}
            y1={a.cy}
            x2={b.cx}
            y2={b.cy}
            className="network-connector"
          />
        );
      })}

      {/* Ovals (fill=#E7F5FF, stroke=#C2E0F7) — Center stays fixed, others drift in slow motion */}
      {nodes.map((node) => (
        <circle
          key={node.id}
          cx={node.cx}
          cy={node.cy}
          r={node.r}
          className="network-node"
        />
      ))}
    </svg>
  );
}
