import { catVar, type CategoryColor } from "@/lib/categories";

// A schematic prerequisite map of the core math areas (design.md §8 "math-map").
// Static SVG: columns are foundations → core → advanced, arrows are prerequisites.

const NW = 152;
const NH = 44;

interface Node {
  id: string;
  label: string;
  x: number;
  y: number;
  color: CategoryColor;
}

// Column bands (design.md §8): Foundations -> Core -> Advanced. Every node
// sits on the same 64px vertical rhythm; each column is vertically centered
// within the tallest column (Advanced, 6 nodes) so the map stays balanced as
// roadmaps are added. Colors are per-column, not per-topic, on purpose - the
// map reads left-to-right as a pipeline, not as five topic categories.
const nodes: Node[] = [
  // Foundations
  { id: "calc", label: "Calculus", x: 20, y: 116, color: "accent" },
  { id: "linalg", label: "Linear Algebra", x: 20, y: 180, color: "accent" },
  { id: "discrete", label: "Discrete Math", x: 20, y: 244, color: "accent" },
  // Core
  { id: "analysis", label: "Real Analysis", x: 384, y: 84, color: "amber" },
  { id: "prob", label: "Probability", x: 384, y: 148, color: "amber" },
  { id: "absalg", label: "Abstract Algebra", x: 384, y: 212, color: "amber" },
  { id: "diffeq", label: "Diff. Equations", x: 384, y: 276, color: "amber" },
  // Advanced
  { id: "complex", label: "Complex Analysis", x: 748, y: 20, color: "lime" },
  { id: "opt", label: "Optimization", x: 748, y: 84, color: "lime" },
  { id: "measure", label: "Measure Theory", x: 748, y: 148, color: "lime" },
  { id: "mlmath", label: "Math for ML", x: 748, y: 212, color: "lime" },
  { id: "numtheory", label: "Number Theory", x: 748, y: 276, color: "lime" },
  { id: "quant", label: "Quant Finance", x: 748, y: 340, color: "lime" },
];

const edges: [string, string][] = [
  ["calc", "analysis"],
  ["calc", "prob"],
  ["calc", "diffeq"],
  ["linalg", "absalg"],
  ["linalg", "opt"],
  ["linalg", "diffeq"],
  ["linalg", "mlmath"],
  ["discrete", "absalg"],
  ["discrete", "numtheory"],
  ["analysis", "complex"],
  ["analysis", "measure"],
  ["analysis", "opt"],
  ["prob", "opt"],
  ["prob", "mlmath"],
  ["prob", "quant"],
  ["opt", "mlmath"],
  ["diffeq", "quant"],
];

const byId = (id: string) => nodes.find((n) => n.id === id)!;

export function CurriculumMap() {
  return (
    <div className="overflow-x-auto rounded-card border-[1.5px] border-line2 bg-surface p-4">
      <svg
        viewBox="0 0 920 440"
        className="h-auto w-full min-w-[680px]"
        role="img"
        aria-label="Prerequisite map of core mathematics areas"
      >
        <defs>
          <marker
            id="arrow"
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M0,0 L10,5 L0,10 z" fill="var(--ink3)" />
          </marker>
        </defs>

        {/* edges (drawn first, so nodes sit on top) */}
        {edges.map(([from, to]) => {
          const s = byId(from);
          const t = byId(to);
          return (
            <line
              key={`${from}-${to}`}
              x1={s.x + NW}
              y1={s.y + NH / 2}
              x2={t.x - 4}
              y2={t.y + NH / 2}
              stroke="var(--ink3)"
              strokeWidth="1.5"
              markerEnd="url(#arrow)"
            />
          );
        })}

        {/* nodes */}
        {nodes.map((n) => {
          const c = catVar(n.color);
          return (
            <g key={n.id}>
              <rect
                x={n.x}
                y={n.y}
                width={NW}
                height={NH}
                rx={10}
                fill="color-mix(in srgb, var(--surface) 100%, transparent)"
                stroke={c}
                strokeWidth="1.5"
              />
              <rect
                x={n.x}
                y={n.y}
                width={NW}
                height={NH}
                rx={10}
                fill={`color-mix(in srgb, ${c} 10%, transparent)`}
              />
              <text
                x={n.x + NW / 2}
                y={n.y + NH / 2 + 4}
                textAnchor="middle"
                fill="var(--ink)"
                fontSize="13"
                fontWeight="600"
                fontFamily="var(--font-sans)"
              >
                {n.label}
              </text>
            </g>
          );
        })}

        {/* column captions */}
        {[
          { x: 96, label: "Foundations" },
          { x: 460, label: "Core" },
          { x: 824, label: "Advanced" },
        ].map((col) => (
          <text
            key={col.label}
            x={col.x}
            y={422}
            textAnchor="middle"
            fill="var(--ink3)"
            fontSize="11"
            fontFamily="var(--font-mono)"
            style={{ textTransform: "uppercase", letterSpacing: "0.14em" }}
          >
            {col.label}
          </text>
        ))}
      </svg>
    </div>
  );
}
