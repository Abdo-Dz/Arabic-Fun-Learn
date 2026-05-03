import { useState, useEffect, useRef } from "react";
import { Link } from "wouter";
import { motion, type Variants } from "framer-motion";
import { ArrowLeft, Volume2, RotateCcw } from "lucide-react";
import { speakArabic } from "@/lib/speech";

const SHAPES = [
  {
    id: "cube",
    nameAr: "مُكَعَّب",
    nameEn: "Cube",
    romanized: "muka'ab",
    color1: "#6366f1",
    color2: "#4f46e5",
    colorLight: "#e0e7ff",
    faces: 6,
    fun: "6 square faces, 8 corners, 12 edges!",
    emoji: "⬜",
  },
  {
    id: "sphere",
    nameAr: "كُرَة",
    nameEn: "Sphere",
    romanized: "kura",
    color1: "#ef4444",
    color2: "#dc2626",
    colorLight: "#fee2e2",
    faces: 0,
    fun: "A perfect round ball — no edges or corners!",
    emoji: "🔴",
  },
  {
    id: "pyramid",
    nameAr: "هَرَم",
    nameEn: "Pyramid",
    romanized: "haram",
    color1: "#f59e0b",
    color2: "#d97706",
    colorLight: "#fef3c7",
    faces: 5,
    fun: "4 triangle faces + 1 square base. Like the Egyptian pyramids!",
    emoji: "🔺",
  },
  {
    id: "cylinder",
    nameAr: "أُسْطُوَانَة",
    nameEn: "Cylinder",
    romanized: "ustuwana",
    color1: "#10b981",
    color2: "#059669",
    colorLight: "#d1fae5",
    faces: 3,
    fun: "2 circle faces and 1 curved face. Like a can of food!",
    emoji: "🟢",
  },
  {
    id: "cone",
    nameAr: "مَخْرُوط",
    nameEn: "Cone",
    romanized: "makhroot",
    color1: "#f97316",
    color2: "#ea580c",
    colorLight: "#ffedd5",
    faces: 2,
    fun: "1 circle base and 1 pointed tip. Like an ice cream cone!",
    emoji: "🍦",
  },
  {
    id: "diamond",
    nameAr: "مَاسَة",
    nameEn: "Diamond",
    romanized: "maasa",
    color1: "#06b6d4",
    color2: "#0891b2",
    colorLight: "#cffafe",
    faces: 8,
    fun: "8 triangle faces. Diamonds sparkle because of their many flat faces!",
    emoji: "💎",
  },
  {
    id: "torus",
    nameAr: "حَلْقَة",
    nameEn: "Torus",
    romanized: "halqa",
    color1: "#ec4899",
    color2: "#db2777",
    colorLight: "#fce7f3",
    faces: 0,
    fun: "A donut or ring shape — 0 flat faces, all curves!",
    emoji: "🍩",
  },
  {
    id: "prism",
    nameAr: "مُوشُور",
    nameEn: "Prism",
    romanized: "mushoor",
    color1: "#8b5cf6",
    color2: "#7c3aed",
    colorLight: "#ede9fe",
    faces: 5,
    fun: "2 triangle faces + 3 rectangle faces. Splits light into a rainbow!",
    emoji: "🔷",
  },
];

// ── CSS 3D shape renderers ──────────────────────────────────────────────────

function CubeShape({ c1, c2, rotating }: { c1: string; c2: string; rotating: boolean }) {
  const s = 64, h = s / 2;
  const face = (transform: string, bg: string, brightness: number = 1) => ({
    position: "absolute" as const,
    width: s, height: s,
    background: bg,
    transform,
    filter: `brightness(${brightness})`,
    border: "1px solid rgba(255,255,255,0.2)",
  });
  return (
    <div style={{ perspective: 220, width: s, height: s, margin: "auto" }}>
      <div style={{
        width: s, height: s, position: "relative",
        transformStyle: "preserve-3d",
        transform: `rotateX(-22deg) rotateY(${rotating ? 0 : 38}deg)`,
        transition: rotating ? "none" : "transform 0.3s ease",
        animation: rotating ? "spin3d 5s linear infinite" : undefined,
      }}>
        <div style={face(`translateZ(${h}px)`, c1, 1)} />
        <div style={face(`rotateY(180deg) translateZ(${h}px)`, c2, 0.55)} />
        <div style={face(`rotateY(90deg) translateZ(${h}px)`, c1, 0.75)} />
        <div style={face(`rotateY(-90deg) translateZ(${h}px)`, c2, 0.65)} />
        <div style={face(`rotateX(90deg) translateZ(${h}px)`, "#fff", 0.35)} />
        <div style={face(`rotateX(-90deg) translateZ(${h}px)`, "#000", 0.2)} />
      </div>
    </div>
  );
}

function SphereShape({ c1, c2 }: { c1: string; c2: string }) {
  return (
    <div style={{
      width: 80, height: 80, borderRadius: "50%", margin: "auto",
      background: `radial-gradient(circle at 35% 32%, #fff 0%, ${c1} 38%, ${c2} 80%, #111 100%)`,
      boxShadow: `0 8px 24px ${c2}80, inset -4px -8px 16px rgba(0,0,0,0.3)`,
    }} />
  );
}

function PyramidShape({ c1, c2 }: { c1: string; c2: string }) {
  return (
    <svg width="80" height="80" viewBox="0 0 80 80" style={{ margin: "auto", display: "block" }}>
      <polygon points="40,4 74,72 6,72" fill={c1} />
      <polygon points="40,4 74,72 40,80" fill={c2} />
      <polygon points="6,72 74,72 40,80" fill="#00000033" />
      <line x1="40" y1="4" x2="40" y2="80" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
    </svg>
  );
}

function CylinderShape({ c1, c2 }: { c1: string; c2: string }) {
  return (
    <svg width="80" height="80" viewBox="0 0 80 80" style={{ margin: "auto", display: "block" }}>
      <rect x="12" y="22" width="56" height="44" rx="2" fill={c1} />
      <ellipse cx="40" cy="66" rx="28" ry="10" fill={c2} />
      <ellipse cx="40" cy="22" rx="28" ry="10" fill="white" fillOpacity="0.4" />
      <rect x="12" y="22" width="56" height="44" rx="2" fill={`url(#cg-${c1.slice(1)})`} />
      <defs>
        <linearGradient id={`cg-${c1.slice(1)}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgba(0,0,0,0.25)" />
          <stop offset="60%" stopColor="transparent" />
          <stop offset="100%" stopColor="rgba(255,255,255,0.15)" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function ConeShape({ c1, c2 }: { c1: string; c2: string }) {
  return (
    <svg width="80" height="80" viewBox="0 0 80 80" style={{ margin: "auto", display: "block" }}>
      <polygon points="40,4 68,72 12,72" fill={c1} />
      <polygon points="40,4 68,72 40,76" fill={c2} />
      <ellipse cx="40" cy="72" rx="28" ry="8" fill={c2} />
      <ellipse cx="40" cy="72" rx="28" ry="8" fill="rgba(0,0,0,0.15)" />
    </svg>
  );
}

function DiamondShape({ c1, c2 }: { c1: string; c2: string }) {
  return (
    <svg width="80" height="80" viewBox="0 0 80 80" style={{ margin: "auto", display: "block" }}>
      <polygon points="40,4 70,32 40,76 10,32" fill={c1} />
      <polygon points="40,4 70,32 40,44" fill="rgba(255,255,255,0.4)" />
      <polygon points="10,32 70,32 40,44" fill={c2} />
      <polygon points="40,44 10,32 40,76" fill={c2} />
      <polygon points="40,44 70,32 40,76" fill={`${c1}cc`} />
    </svg>
  );
}

function TorusShape({ c1, c2 }: { c1: string; c2: string }) {
  return (
    <div style={{
      width: 80, height: 80, margin: "auto", position: "relative",
      display: "flex", alignItems: "center", justifyContent: "center",
    }}>
      <div style={{
        width: 72, height: 72, borderRadius: "50%",
        border: `18px solid ${c1}`,
        boxShadow: `0 0 0 2px ${c2}, inset 0 4px 12px rgba(0,0,0,0.3), 0 6px 20px ${c1}80`,
        background: "transparent",
      }} />
    </div>
  );
}

function PrismShape({ c1, c2 }: { c1: string; c2: string }) {
  return (
    <svg width="80" height="80" viewBox="0 0 80 80" style={{ margin: "auto", display: "block" }}>
      {/* Front triangle face */}
      <polygon points="40,6 70,68 10,68" fill={c1} />
      {/* Right side */}
      <polygon points="70,68 76,60 46,2 40,6" fill={c2} />
      {/* Bottom */}
      <polygon points="10,68 70,68 76,60 16,60" fill="rgba(0,0,0,0.25)" />
      {/* Light streak */}
      <polygon points="40,6 46,2 54,28 48,28" fill="rgba(255,255,255,0.45)" />
    </svg>
  );
}

function ShapeRenderer({ shape, rotating }: { shape: typeof SHAPES[0]; rotating: boolean }) {
  const props = { c1: shape.color1, c2: shape.color2 };
  switch (shape.id) {
    case "cube":     return <CubeShape c1={shape.color1} c2={shape.color2} rotating={rotating} />;
    case "sphere":   return <SphereShape {...props} />;
    case "pyramid":  return <PyramidShape {...props} />;
    case "cylinder": return <CylinderShape {...props} />;
    case "cone":     return <ConeShape {...props} />;
    case "diamond":  return <DiamondShape {...props} />;
    case "torus":    return <TorusShape {...props} />;
    case "prism":    return <PrismShape {...props} />;
    default:         return <SphereShape {...props} />;
  }
}

const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } };
const cardAnim = {
  hidden: { opacity: 0, scale: 0.88, y: 16 },
  show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring" as const, stiffness: 280, damping: 22 } },
};

export default function Shapes3D() {
  const [speaking, setSpeaking] = useState<string | null>(null);
  const [selected, setSelected] = useState<typeof SHAPES[0] | null>(null);
  const [rotating, setRotating] = useState(false);

  // Inject CSS keyframe for cube spin
  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `@keyframes spin3d { from { transform: rotateX(-22deg) rotateY(0deg); } to { transform: rotateX(-22deg) rotateY(360deg); } }`;
    document.head.appendChild(style);
    return () => { document.head.removeChild(style); };
  }, []);

  const handleSpeak = (shape: typeof SHAPES[0]) => {
    setSpeaking(shape.id);
    speakArabic(shape.nameAr);
    setTimeout(() => setSpeaking(null), 2000);
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border px-4 py-3 flex items-center gap-3">
        <Link href="/">
          <button className="p-2 rounded-xl hover:bg-muted transition-colors"><ArrowLeft size={20} /></button>
        </Link>
        <div className="flex-1">
          <h1 className="text-xl font-extrabold">3D Shapes</h1>
          <p className="text-xs text-muted-foreground">الأشكال الثلاثية الأبعاد • Tap any shape to hear its name</p>
        </div>
        <button
          onClick={() => setRotating((r) => !r)}
          className={`flex items-center gap-1.5 text-xs font-bold px-3 py-2 rounded-xl transition-all ${rotating ? "bg-primary text-white" : "bg-muted text-muted-foreground"}`}
        >
          <RotateCcw size={13} /> {rotating ? "Spinning" : "Spin"}
        </button>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-5 space-y-5">
        {/* Intro */}
        <div className="bg-gradient-to-br from-primary/10 to-teal-50 border border-primary/20 rounded-2xl p-4">
          <p className="font-bold text-sm mb-1">3D Shapes in Arabic</p>
          <p className="text-xs text-muted-foreground">Tap the Spin button to animate the cube! Tap any shape card to hear its Arabic name and learn a fun fact.</p>
        </div>

        {/* Shape grid */}
        <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-2 gap-3">
          {SHAPES.map((shape) => (
            <motion.button
              key={shape.id}
              variants={cardAnim}
              whileTap={{ scale: 0.96 }}
              onClick={() => { setSelected(selected?.id === shape.id ? null : shape); handleSpeak(shape); }}
              className={`rounded-3xl border-2 p-4 flex flex-col items-center gap-3 cursor-pointer transition-all text-left ${selected?.id === shape.id ? "border-transparent shadow-lg scale-[1.02]" : "border-border bg-card hover:border-primary/30"}`}
              style={selected?.id === shape.id ? { background: shape.colorLight, borderColor: shape.color1 } : {}}
            >
              {/* Shape visual */}
              <div className="w-20 h-20 flex items-center justify-center">
                <ShapeRenderer shape={shape} rotating={rotating && selected?.id === shape.id} />
              </div>

              {/* Name */}
              <div className="text-center w-full">
                <p className="font-arabic text-2xl font-black" style={{ color: shape.color1 }} dir="rtl">{shape.nameAr}</p>
                <p className="text-xs text-muted-foreground italic">{shape.romanized}</p>
                <p className="text-sm font-bold text-foreground">{shape.nameEn}</p>
              </div>

              {/* Audio icon */}
              <Volume2
                size={14}
                className="transition-all"
                style={{ color: speaking === shape.id ? shape.color1 : undefined }}
              />
            </motion.button>
          ))}
        </motion.div>

        {/* Detail panel */}
        {selected && (
          <motion.div
            key={selected.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-3xl p-5 space-y-3 border-2"
            style={{ background: selected.colorLight, borderColor: selected.color1 }}
          >
            <div className="flex items-center gap-4">
              <div className="w-24 h-24 flex-shrink-0 flex items-center justify-center">
                <ShapeRenderer shape={selected} rotating={rotating} />
              </div>
              <div className="flex-1">
                <p className="font-arabic text-3xl font-black" style={{ color: selected.color1 }} dir="rtl">{selected.nameAr}</p>
                <p className="text-xs text-muted-foreground italic mb-1">{selected.romanized}</p>
                <p className="text-xl font-extrabold text-foreground">{selected.nameEn}</p>
                {selected.faces > 0 && (
                  <span className="inline-block text-xs font-bold px-2 py-0.5 rounded-lg mt-1" style={{ background: selected.color1, color: "#fff" }}>
                    {selected.faces} faces
                  </span>
                )}
              </div>
            </div>
            <div className="bg-white/70 rounded-2xl px-4 py-3">
              <p className="text-sm font-semibold text-foreground">💡 {selected.fun}</p>
            </div>
            <button
              onClick={() => handleSpeak(selected)}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl font-bold text-white transition-all active:scale-95"
              style={{ background: selected.color1 }}
            >
              <Volume2 size={16} />
              {speaking === selected.id ? "Speaking…" : `Hear "${selected.nameAr}"`}
            </button>
          </motion.div>
        )}

        {/* Summary list */}
        <div className="bg-muted/50 rounded-2xl p-4">
          <p className="text-xs font-extrabold text-muted-foreground uppercase tracking-wide mb-3">All 3D Shapes</p>
          <div className="grid grid-cols-2 gap-y-2 gap-x-4">
            {SHAPES.map((s) => (
              <div key={s.id} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: s.color1 }} />
                <span className="font-arabic text-base font-bold" style={{ color: s.color1 }} dir="rtl">{s.nameAr}</span>
                <span className="text-xs text-muted-foreground">{s.nameEn}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
