import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { RotateCcw, Check } from "lucide-react";

interface ArabicLetter {
  letter: string;
  name: string;
  nameAr: string;
  transliteration: string;
  exampleWord: string;
  exampleWordAr: string;
  forms: { isolated: string; initial: string; medial: string; final: string };
}

interface TracingGameProps {
  letters: ArabicLetter[];
  onComplete: (score: number, total: number) => void;
}

function TracingCanvas({ letter, onDone }: { letter: ArabicLetter; onDone: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [drawing, setDrawing] = useState(false);
  const [strokes, setStrokes] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setStrokes(0);
    setDone(false);
  }, [letter]);

  const getPos = (e: React.MouseEvent | React.TouchEvent, canvas: HTMLCanvasElement) => {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    if ("touches" in e) {
      const t = e.touches[0];
      return { x: (t.clientX - rect.left) * scaleX, y: (t.clientY - rect.top) * scaleY };
    }
    return { x: (e.clientX - rect.left) * scaleX, y: (e.clientY - rect.top) * scaleY };
  };

  const startDraw = (e: React.MouseEvent | React.TouchEvent) => {
    if (done) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    e.preventDefault();
    setDrawing(true);
    const pos = getPos(e, canvas);
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
    ctx.strokeStyle = "#0f766e";
    ctx.lineWidth = 8;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!drawing || done) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    e.preventDefault();
    const pos = getPos(e, canvas);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
  };

  const endDraw = () => {
    if (!drawing) return;
    setDrawing(false);
    setStrokes((s) => s + 1);
  };

  const handleClear = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setStrokes(0);
    setDone(false);
  };

  const handleDone = () => {
    setDone(true);
    setTimeout(onDone, 600);
  };

  return (
    <div className="flex flex-col items-center gap-4 w-full">
      <div className="relative w-full max-w-xs aspect-square rounded-3xl border-2 border-primary/20 overflow-hidden bg-gradient-to-br from-primary/5 to-teal-50">
        {/* Ghost letter */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
          <span className="font-arabic text-9xl text-primary/10" dir="rtl" style={{ lineHeight: 1 }}>
            {letter.letter}
          </span>
        </div>
        {/* Drawing canvas */}
        <canvas
          ref={canvasRef}
          width={300}
          height={300}
          className="absolute inset-0 w-full h-full touch-none cursor-crosshair"
          onMouseDown={startDraw}
          onMouseMove={draw}
          onMouseUp={endDraw}
          onMouseLeave={endDraw}
          onTouchStart={startDraw}
          onTouchMove={draw}
          onTouchEnd={endDraw}
          data-testid="tracing-canvas"
        />
      </div>

      <p className="text-sm text-muted-foreground font-semibold">
        Trace the letter <span className="font-arabic text-primary text-lg" dir="rtl">{letter.letter}</span> ({letter.name})
      </p>

      <div className="flex gap-3 w-full max-w-xs">
        <button
          onClick={handleClear}
          data-testid="btn-clear"
          className="flex-1 flex items-center justify-center gap-2 bg-muted text-foreground font-bold px-4 py-3 rounded-2xl hover:bg-muted/80 active:scale-95 transition-all"
        >
          <RotateCcw size={18} />
          Clear
        </button>
        <button
          onClick={handleDone}
          disabled={strokes === 0 || done}
          data-testid="btn-done-trace"
          className="flex-1 flex items-center justify-center gap-2 bg-primary text-white font-bold px-4 py-3 rounded-2xl shadow-md hover:bg-primary/90 active:scale-95 transition-all disabled:opacity-40"
        >
          <Check size={18} />
          Done!
        </button>
      </div>
    </div>
  );
}

export function TracingGame({ letters, onComplete }: TracingGameProps) {
  const [index, setIndex] = useState(0);
  const [completed, setCompleted] = useState(0);

  const handleLetterDone = () => {
    const newCompleted = completed + 1;
    setCompleted(newCompleted);
    if (index < letters.length - 1) {
      setIndex((i) => i + 1);
    } else {
      onComplete(newCompleted, letters.length);
    }
  };

  return (
    <div className="flex flex-col items-center gap-6 py-4">
      {/* Progress dots */}
      <div className="flex gap-2">
        {letters.map((_, i) => (
          <div
            key={i}
            className={`w-3 h-3 rounded-full transition-all ${i < completed ? "bg-green-400" : i === index ? "bg-primary scale-125" : "bg-muted-foreground/20"}`}
          />
        ))}
      </div>

      <motion.div
        key={index}
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ type: "spring" as const, stiffness: 280, damping: 24 }}
        className="w-full flex flex-col items-center"
      >
        <TracingCanvas letter={letters[index]} onDone={handleLetterDone} />
      </motion.div>
    </div>
  );
}
