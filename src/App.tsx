import { PointerEvent, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Clock3,
  Lightbulb,
  Minus,
  Pause,
  Play,
  Plus,
  RefreshCw,
  ShoppingCart,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import { HiddenObject, ObjectKind, level } from './gameData';

type Point = { x: number; y: number };
type Miss = Point & { id: number };

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

const formatTime = (seconds: number) => {
  const minutes = Math.floor(seconds / 60).toString().padStart(2, '0');
  const rest = (seconds % 60).toString().padStart(2, '0');
  return `${minutes}:${rest}`;
};

function SceneArt() {
  const buildings = [
    [34, 88, 150, 205, '#ff8f7e'],
    [206, 86, 174, 176, '#ffd166'],
    [408, 72, 162, 214, '#69d2e7'],
    [604, 92, 204, 196, '#b98cff'],
    [42, 1348, 190, 186, '#63cdda'],
    [276, 1308, 174, 226, '#f9ca6b'],
    [500, 1280, 156, 230, '#ff9f80'],
    [690, 1236, 164, 264, '#78e08f'],
  ] as const;
  const stalls = [
    [92, 468, '#f66d9b'],
    [662, 474, '#3ac1d6'],
    [126, 916, '#ffb84d'],
    [694, 930, '#ff6b6b'],
    [232, 1110, '#6c5ce7'],
    [596, 1136, '#00b894'],
  ] as const;
  const trees = [
    [88, 766],
    [820, 696],
    [84, 1102],
    [804, 1128],
    [518, 1016],
    [304, 704],
  ] as const;
  const people = useMemo(
    () =>
      Array.from({ length: 188 }, (_, index) => {
        const col = index % 16;
        const row = Math.floor(index / 16);
        const x = 34 + col * 56 + ((row * 37 + col * 19) % 28);
        const y = 126 + row * 116 + ((row * 31 + col * 23) % 56);
        const shirt = ['#ef5f67', '#42a5f5', '#ffd166', '#5ccf75', '#b471ff', '#ff9d4d', '#26de81', '#fc5c65'][index % 8];
        const scale = 0.62 + ((index * 7) % 5) * 0.07;
        return { x, y, shirt, scale };
      }),
    [],
  );

  const confetti = useMemo(
    () =>
      Array.from({ length: 360 }, (_, index) => ({
        x: (index * 97) % 900,
        y: 55 + ((index * 149) % 1460),
        fill: ['#ff6384', '#36a2eb', '#ffce56', '#4bc0c0', '#9966ff'][index % 5],
      })),
    [],
  );

  const props = useMemo(
    () =>
      Array.from({ length: 76 }, (_, index) => ({
        x: 28 + ((index * 113) % 844),
        y: 170 + ((index * 173) % 1250),
        color: ['#ff7675', '#55efc4', '#74b9ff', '#ffeaa7', '#a29bfe', '#fd79a8'][index % 6],
        kind: index % 4,
      })),
    [],
  );

  return (
    <svg className="scene-art" viewBox="0 0 900 1600" aria-hidden="true">
      <defs>
        <linearGradient id="skywash" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#9de2ff" />
          <stop offset="52%" stopColor="#fff0a8" />
          <stop offset="100%" stopColor="#ffb7cf" />
        </linearGradient>
        <pattern id="tile" width="36" height="36" patternUnits="userSpaceOnUse">
          <path d="M0 0h36v36H0z" fill="#f7d88b" />
          <path d="M0 0h36M0 18h36M0 36h36M0 0v36M18 0v36M36 0v36" stroke="#e7b66b" strokeWidth="2" opacity=".45" />
        </pattern>
      </defs>

      <rect width="900" height="1600" fill="url(#skywash)" />
      <g opacity=".22">
        <path d="M0 214h900M0 434h900M0 654h900M0 874h900M0 1094h900M0 1314h900" stroke="#ffffff" strokeWidth="8" />
        <path d="M120 0v1600M320 0v1600M520 0v1600M720 0v1600" stroke="#ffffff" strokeWidth="8" />
      </g>
      <path d="M-80 1050C140 920 232 860 392 890c150 28 258 156 590 50v740H-80z" fill="#a4e4a4" />
      <path d="M-40 1180C160 1050 400 1006 610 1076c122 40 210 28 340-20v566H-40z" fill="#74c783" />
      <path d="M-80 290C148 362 262 452 394 612c92 112 210 170 586 180" fill="none" stroke="#6f717c" strokeWidth="126" />
      <path d="M-40 1290C160 1114 326 1024 548 970c116-28 252-82 418-224" fill="none" stroke="#5f626d" strokeWidth="132" />
      <path d="M956 292C720 392 600 480 520 640c-82 164-190 230-560 248" fill="none" stroke="#686b77" strokeWidth="84" opacity=".9" />
      <path d="M-80 290C148 362 262 452 394 612c92 112 210 170 586 180" fill="none" stroke="#e9edf5" strokeWidth="12" strokeDasharray="48 46" />
      <path d="M-40 1290C160 1114 326 1024 548 970c116-28 252-82 418-224" fill="none" stroke="#e9edf5" strokeWidth="12" strokeDasharray="48 46" />
      <path d="M956 292C720 392 600 480 520 640c-82 164-190 230-560 248" fill="none" stroke="#f0f4ff" strokeWidth="9" strokeDasharray="34 36" opacity=".9" />
      <path d="M0 776h900v540H0z" fill="url(#tile)" opacity=".82" />

      <g className="buildings">
        {buildings.map(([x, y, w, h, fill], index) => (
          <g key={index}>
            <rect x={x} y={y} width={w} height={h} rx="16" fill={fill} stroke="#51425f" strokeWidth="5" />
            <path d={`M${x - 10} ${y + 20}h${w + 20}l-22-52h-${w - 24}z`} fill={index % 2 ? '#e8505b' : '#2f80ed'} stroke="#51425f" strokeWidth="5" />
            {Array.from({ length: 6 }, (_, pane) => (
              <rect
                key={pane}
                x={x + 22 + (pane % 3) * 44}
                y={y + 42 + Math.floor(pane / 3) * 58}
                width="26"
                height="34"
                rx="5"
                fill="#fff7c8"
                stroke="#51425f"
                strokeWidth="3"
              />
            ))}
          </g>
        ))}
      </g>

      <g className="temple">
        <path d="M450 326l142 160H308z" fill="#e74c3c" stroke="#5a374b" strokeWidth="7" />
        <path d="M326 494h248l-34 46H360z" fill="#48dbfb" stroke="#5a374b" strokeWidth="6" />
        <path d="M450 224l92 118H358z" fill="#f8c74a" stroke="#5a374b" strokeWidth="7" />
        <path d="M386 340h128M362 392h176M338 444h224" stroke="#ffd166" strokeWidth="9" strokeLinecap="round" />
        <rect x="328" y="486" width="244" height="248" rx="14" fill="#fff3bf" stroke="#5a374b" strokeWidth="7" />
        <path d="M366 734h168l-18 156H384z" fill="#f48c45" stroke="#5a374b" strokeWidth="7" />
        <path d="M418 622c0-42 64-42 64 0v112h-64z" fill="#4ecdc4" stroke="#5a374b" strokeWidth="6" />
        <path d="M288 744h324" stroke="#5a374b" strokeWidth="8" />
        <circle cx="450" cy="194" r="28" fill="#ffed66" stroke="#5a374b" strokeWidth="6" />
        <path d="M300 806c42 32 78 44 126 26M474 832c54 22 96 10 142-28" stroke="#fff0a3" strokeWidth="8" strokeLinecap="round" opacity=".75" />
      </g>

      <g className="stalls">
        {stalls.map(([x, y, color], index) => (
          <g key={index}>
            <rect x={x} y={y} width="112" height="82" rx="10" fill="#fff4d6" stroke="#513b56" strokeWidth="5" />
            <path d={`M${x - 10} ${y + 8}h132l-18-46H${x + 8}z`} fill={color} stroke="#513b56" strokeWidth="5" />
            <path d={`M${x + 6} ${y - 20}h100`} stroke="#fff" strokeWidth="12" strokeDasharray="18 14" />
          </g>
        ))}
      </g>

      <g className="trees">
        {trees.map(([x, y], index) => (
          <g key={index}>
            <rect x={x - 10} y={y + 34} width="20" height="58" rx="8" fill="#9c6644" />
            <circle cx={x} cy={y} r="46" fill={index % 2 ? '#2ecc71' : '#7bed9f'} stroke="#2d6a4f" strokeWidth="5" />
            <circle cx={x - 24} cy={y + 18} r="28" fill="#57cc99" />
            <circle cx={x + 28} cy={y + 16} r="28" fill="#38b000" />
          </g>
        ))}
      </g>

      <g className="vehicles">
        <g transform="translate(640 315)">
          <rect width="114" height="62" rx="18" fill="#ffcb47" stroke="#423144" strokeWidth="5" />
          <rect x="24" y="-30" width="66" height="40" rx="12" fill="#63d2ff" stroke="#423144" strokeWidth="5" />
          <circle cx="26" cy="66" r="16" fill="#2d3436" />
          <circle cx="88" cy="66" r="16" fill="#2d3436" />
        </g>
        <g transform="translate(130 1328)">
          <rect width="132" height="58" rx="18" fill="#f368e0" stroke="#423144" strokeWidth="5" />
          <rect x="36" y="-38" width="56" height="48" rx="12" fill="#48dbfb" stroke="#423144" strokeWidth="5" />
          <circle cx="28" cy="64" r="17" fill="#2d3436" />
          <circle cx="104" cy="64" r="17" fill="#2d3436" />
        </g>
      </g>

      <g className="micro-props">
        {props.map((prop, index) => (
          <g key={index} transform={`translate(${prop.x} ${prop.y}) rotate(${(index * 29) % 360})`}>
            {prop.kind === 0 && <rect x="-12" y="-12" width="24" height="24" rx="5" fill={prop.color} stroke="#513b56" strokeWidth="4" />}
            {prop.kind === 1 && <circle cx="0" cy="0" r="13" fill={prop.color} stroke="#513b56" strokeWidth="4" />}
            {prop.kind === 2 && <path d="M0-16l16 30h-32z" fill={prop.color} stroke="#513b56" strokeWidth="4" />}
            {prop.kind === 3 && <path d="M-15 8c12-28 18-28 30 0-12 10-18 10-30 0z" fill={prop.color} stroke="#513b56" strokeWidth="4" />}
          </g>
        ))}
      </g>

      {confetti.map((dot, index) => (
        <rect key={index} x={dot.x} y={dot.y} width="7" height="7" rx="2" fill={dot.fill} opacity=".65" transform={`rotate(${index * 17} ${dot.x} ${dot.y})`} />
      ))}

      {people.map((person, index) => (
        <g key={index} transform={`translate(${person.x} ${person.y}) scale(${person.scale})`}>
          <ellipse cx="0" cy="36" rx="16" ry="5" fill="rgba(52, 42, 64, .18)" />
          <circle cx="0" cy="0" r="10" fill="#6b3f2a" />
          <circle cx="0" cy="-3" r="8" fill="#ffd2a6" />
          <path d="M-12 12c4-15 20-15 24 0l7 28h-38z" fill={person.shirt} stroke="#513b56" strokeWidth="3" />
          <path d="M-10 40h20" stroke="#513b56" strokeWidth="4" strokeLinecap="round" />
        </g>
      ))}

      <path d="M0 1518c76-56 134-20 196-48 74-32 142 26 210-20 78-52 150 34 224-8 80-46 172-8 270-18v176H0z" fill="#dff2ff" opacity=".9" />
      <path d="M0 1548c92-38 136 16 208-12 74-28 142 20 210-10 72-34 138 26 222-8 82-34 154 0 260-8v90H0z" fill="#b8dcff" opacity=".9" />
    </svg>
  );
}

function ObjectSprite({ kind, compact = false }: { kind: ObjectKind; compact?: boolean }) {
  const stroke = compact ? 6 : 5;
  return (
    <svg className="object-sprite" viewBox="0 0 100 100" aria-hidden="true">
      {kind === 'taru' && (
        <>
          <path d="M50 12l22 20-8 40H36l-8-40z" fill="#b07cff" stroke="#43305f" strokeWidth={stroke} />
          <circle cx="50" cy="44" r="20" fill="#ffd4b1" stroke="#43305f" strokeWidth={stroke} />
          <path d="M35 62c10 12 22 12 32 0l12 24H23z" fill="#8e5cf7" stroke="#43305f" strokeWidth={stroke} />
          <circle cx="43" cy="42" r="4" fill="#43305f" />
          <circle cx="57" cy="42" r="4" fill="#43305f" />
        </>
      )}
      {kind === 'kite' && (
        <>
          <path d="M50 8l34 38-34 46-34-46z" fill="#ff5c8a" stroke="#43305f" strokeWidth={stroke} />
          <path d="M50 8v84M16 46h68" stroke="#ffe66d" strokeWidth="7" />
          <path d="M50 92c-4 10-12 8-13 18" stroke="#43305f" strokeWidth={stroke} fill="none" />
        </>
      )}
      {kind === 'laddu' && (
        <>
          <circle cx="50" cy="54" r="32" fill="#f6b93b" stroke="#633f1d" strokeWidth={stroke} />
          <circle cx="38" cy="44" r="5" fill="#ffeaa7" />
          <circle cx="60" cy="62" r="5" fill="#ffeaa7" />
          <circle cx="54" cy="38" r="4" fill="#c76f16" />
          <path d="M20 82h60" stroke="#633f1d" strokeWidth="8" strokeLinecap="round" />
        </>
      )}
      {kind === 'rickshaw' && (
        <>
          <path d="M18 58h54l12 18H22z" fill="#1dd1a1" stroke="#22313f" strokeWidth={stroke} />
          <path d="M30 32h34l16 26H16z" fill="#ffd166" stroke="#22313f" strokeWidth={stroke} />
          <circle cx="28" cy="80" r="12" fill="#2d3436" />
          <circle cx="76" cy="80" r="12" fill="#2d3436" />
        </>
      )}
      {kind === 'umbrella' && (
        <>
          <path d="M16 50a34 34 0 0 1 68 0z" fill="#48dbfb" stroke="#26324a" strokeWidth={stroke} />
          <path d="M28 50a22 22 0 0 1 44 0" fill="#ff6b6b" stroke="#26324a" strokeWidth={stroke} />
          <path d="M50 50v34c0 10 18 10 18-2" stroke="#26324a" strokeWidth={stroke} fill="none" strokeLinecap="round" />
        </>
      )}
      {kind === 'drum' && (
        <>
          <ellipse cx="50" cy="24" rx="30" ry="14" fill="#ffeaa7" stroke="#422d40" strokeWidth={stroke} />
          <path d="M20 24l10 54c12 10 28 10 40 0l10-54" fill="#ff6b6b" stroke="#422d40" strokeWidth={stroke} />
          <path d="M32 38l36 28M68 38L32 66" stroke="#fff3bf" strokeWidth="7" strokeLinecap="round" />
          <ellipse cx="50" cy="78" rx="20" ry="10" fill="#c44569" />
        </>
      )}
      {kind === 'lotus' && (
        <>
          <path d="M50 22c16 18 14 38 0 54-14-16-16-36 0-54z" fill="#ff6bcb" stroke="#43305f" strokeWidth={stroke} />
          <path d="M28 38c18 4 30 20 28 42-22-2-34-18-28-42z" fill="#ff92dc" stroke="#43305f" strokeWidth={stroke} />
          <path d="M72 38c-18 4-30 20-28 42 22-2 34-18 28-42z" fill="#ff92dc" stroke="#43305f" strokeWidth={stroke} />
          <path d="M24 82h52" stroke="#2ecc71" strokeWidth="9" strokeLinecap="round" />
        </>
      )}
      {kind === 'tea' && (
        <>
          <path d="M26 40h40v26c0 15-40 15-40 0z" fill="#fff4d6" stroke="#4b2e2e" strokeWidth={stroke} />
          <path d="M66 48h10c12 0 12 20 0 20H66" fill="none" stroke="#4b2e2e" strokeWidth={stroke} />
          <path d="M32 40h28" stroke="#b5651d" strokeWidth="9" strokeLinecap="round" />
          <path d="M36 24c-8-10 10-12 2-22M52 26c-8-10 10-12 2-22" stroke="#6c5ce7" strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M20 82h58" stroke="#4b2e2e" strokeWidth="7" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}

function HiddenObjectButton({
  object,
  found,
  hinted,
  onFound,
}: {
  object: HiddenObject;
  found: boolean;
  hinted: boolean;
  onFound: (id: string) => void;
}) {
  return (
    <button
      className={`hidden-object ${found ? 'is-found' : ''} ${hinted ? 'is-hinted' : ''}`}
      style={{
        left: object.x,
        top: object.y,
        width: object.radius * 2,
        height: object.radius * 2,
      }}
      aria-label={object.label}
      data-object
      disabled={found}
      onClick={(event) => {
        event.stopPropagation();
        onFound(object.id);
      }}
    >
      <span className="found-pop" />
    </button>
  );
}

function ObjectIcon({ object }: { object: HiddenObject }) {
  return <img className="object-icon" src={object.iconSrc} alt="" draggable="false" />;
}

function TutorialCue() {
  return (
    <div className="tutorial-cue" aria-hidden="true">
      <div className="tutorial-ring" />
      <svg className="tutorial-hand" viewBox="0 0 130 150">
        <path
          d="M55 132c-19-6-28-21-27-45l1-33c0-8 13-9 14-1l2 24 1-49c0-10 15-10 16 0l1 43 4-35c2-9 16-7 15 3l-3 36 8-26c3-9 17-5 14 5l-9 35 10-13c7-8 19 1 13 10l-18 28c-10 15-24 23-43 18z"
          fill="#fff7ec"
          stroke="#6c5b7b"
          strokeWidth="7"
          strokeLinejoin="round"
        />
        <path d="M44 78c11 0 24 8 31 21" fill="none" stroke="#d9c7b7" strokeWidth="5" strokeLinecap="round" />
      </svg>
    </div>
  );
}

export default function App() {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const pointerRef = useRef<{ id: number; start: Point; pan: Point; moved: boolean } | null>(null);
  const [foundIds, setFoundIds] = useState<Set<string>>(() => new Set());
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isShopOpen, setIsShopOpen] = useState(false);
  const [hintsRemaining, setHintsRemaining] = useState(3);
  const [hintedId, setHintedId] = useState<string | null>(null);
  const [miss, setMiss] = useState<Miss | null>(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState<Point>({ x: 0, y: 0 });
  const [layout, setLayout] = useState({ scale: 1, offsetX: 0, offsetY: 0, width: 0, height: 0 });

  const foundCount = foundIds.size;
  const isComplete = foundCount === level.objects.length;

  const clampPan = useCallback(
    (nextPan: Point, nextZoom = zoom) => {
      const scaledWidth = level.sceneWidth * layout.scale * nextZoom;
      const scaledHeight = level.sceneHeight * layout.scale * nextZoom;
      const extraX = Math.max(0, (scaledWidth - layout.width) / 2 + 42);
      const extraY = Math.max(0, (scaledHeight - layout.height) / 2 + 42);
      return {
        x: clamp(nextPan.x, -extraX, extraX),
        y: clamp(nextPan.y, -extraY, extraY),
      };
    },
    [layout.height, layout.scale, layout.width, zoom],
  );

  useEffect(() => {
    const updateLayout = () => {
      const viewport = viewportRef.current;
      if (!viewport) return;
      const rect = viewport.getBoundingClientRect();
      const baseScale = Math.max(rect.width / level.sceneWidth, rect.height / level.sceneHeight);
      const scaledWidth = level.sceneWidth * baseScale * zoom;
      const scaledHeight = level.sceneHeight * baseScale * zoom;
      setLayout({
        scale: baseScale,
        offsetX: (rect.width - scaledWidth) / 2,
        offsetY: (rect.height - scaledHeight) / 2,
        width: rect.width,
        height: rect.height,
      });
    };

    updateLayout();
    const observer = new ResizeObserver(updateLayout);
    if (viewportRef.current) observer.observe(viewportRef.current);
    window.addEventListener('resize', updateLayout);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateLayout);
    };
  }, [zoom]);

  useEffect(() => {
    if (isPaused || isComplete) return;
    const timer = window.setInterval(() => setElapsedSeconds((seconds) => seconds + 1), 1000);
    return () => window.clearInterval(timer);
  }, [isComplete, isPaused]);

  useEffect(() => {
    if (!hintedId) return;
    const timeout = window.setTimeout(() => setHintedId(null), 2500);
    return () => window.clearTimeout(timeout);
  }, [hintedId]);

  useEffect(() => {
    if (!miss) return;
    const timeout = window.setTimeout(() => setMiss(null), 550);
    return () => window.clearTimeout(timeout);
  }, [miss]);

  const onFound = (id: string) => {
    if (isPaused || isComplete) return;
    setFoundIds((current) => {
      const next = new Set(current);
      next.add(id);
      return next;
    });
    setHintedId(null);
  };

  const restart = () => {
    setFoundIds(new Set());
    setElapsedSeconds(0);
    setIsPaused(false);
    setIsShopOpen(false);
    setHintsRemaining(3);
    setHintedId(null);
    setMiss(null);
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const useHint = () => {
    if (hintsRemaining <= 0 || isPaused || isComplete) return;
    const remaining = level.objects.find((object) => !foundIds.has(object.id));
    if (!remaining) return;
    setHintsRemaining((count) => count - 1);
    setHintedId(remaining.id);
  };

  const changeZoom = (delta: number) => {
    setZoom((current) => {
      const next = clamp(Number((current + delta).toFixed(2)), 1, 1.8);
      setPan((currentPan) => clampPan(currentPan, next));
      return next;
    });
  };

  const getLocalPoint = (event: PointerEvent<HTMLDivElement>): Point => {
    const rect = event.currentTarget.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (isPaused || isComplete || (event.target as HTMLElement).closest('[data-object]')) return;
    const start = getLocalPoint(event);
    pointerRef.current = { id: event.pointerId, start, pan, moved: false };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const pointer = pointerRef.current;
    if (!pointer || pointer.id !== event.pointerId) return;
    const current = getLocalPoint(event);
    const dx = current.x - pointer.start.x;
    const dy = current.y - pointer.start.y;
    if (Math.abs(dx) + Math.abs(dy) > 8) pointer.moved = true;
    setPan(clampPan({ x: pointer.pan.x + dx, y: pointer.pan.y + dy }));
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const pointer = pointerRef.current;
    pointerRef.current = null;
    if (!pointer || pointer.id !== event.pointerId) return;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    if (pointer.moved || (event.target as HTMLElement).closest('[data-object]')) return;
    const point = getLocalPoint(event);
    setMiss({ ...point, id: Date.now() });
  };

  const worldTransform = `translate(${layout.offsetX + pan.x}px, ${layout.offsetY + pan.y}px) scale(${layout.scale * zoom})`;

  return (
    <main className="app-shell">
      <section className="phone-frame" aria-label={level.title}>
        <div
          className="scene-viewport"
          ref={viewportRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => {
            pointerRef.current = null;
          }}
          onWheel={(event) => {
            event.preventDefault();
            changeZoom(event.deltaY > 0 ? -0.1 : 0.1);
          }}
        >
          <div className="scene-world" style={{ transform: worldTransform }}>
            <img className="scene-image" src={level.sceneSrc} alt="" draggable="false" />
            {level.objects.map((object) => (
              <HiddenObjectButton
                key={object.id}
                object={object}
                found={foundIds.has(object.id)}
                hinted={hintedId === object.id}
                onFound={onFound}
              />
            ))}
          </div>
          {miss && (
            <div className="miss-ring" style={{ left: miss.x, top: miss.y }} key={miss.id}>
              <X size={22} />
            </div>
          )}
          {!isPaused && !isComplete && foundCount === 0 && <TutorialCue />}
        </div>

        <div className="top-left stack">
          <button className="icon-button large" type="button" aria-label="Pause" onClick={() => setIsPaused(true)}>
            <Pause />
          </button>
          <button className="icon-button" type="button" aria-label="Shop" onClick={() => setIsShopOpen(true)}>
            <ShoppingCart />
          </button>
        </div>

        <div className="top-right stack">
          <div className="coin-badge">
            <span className="coin">T</span>
            <strong>1600</strong>
          </div>
          <div className="progress-badge">
            <Sparkles size={17} />
            <strong>
              {foundCount}/{level.objects.length}
            </strong>
          </div>
          <div className="timer-badge">
            <Clock3 size={17} />
            <strong>{formatTime(elapsedSeconds)}</strong>
          </div>
        </div>

        <div className="zoom-controls" aria-label="Zoom controls">
          <button className="mini-button" type="button" aria-label="Zoom out" onClick={() => changeZoom(-0.1)}>
            <Minus size={18} />
          </button>
          <button className="mini-button" type="button" aria-label="Zoom in" onClick={() => changeZoom(0.1)}>
            <Plus size={18} />
          </button>
        </div>

        <div className="object-tray">
          <div className="cloud cloud-one" />
          <div className="cloud cloud-two" />
          <div className="tray-items">
            {level.objects.map((object) => {
              const found = foundIds.has(object.id);
              return (
                <button
                  type="button"
                  className={`tray-item ${found ? 'is-found' : ''}`}
                  key={object.id}
                  aria-label={object.label}
                  onClick={() => {
                    if (!found) setHintedId(object.id);
                  }}
                >
                  <ObjectIcon object={object} />
                </button>
              );
            })}
            <button
              type="button"
              className={`tray-item hint ${hintsRemaining <= 0 ? 'is-empty' : ''}`}
              aria-label="Hint"
              onClick={useHint}
            >
              <Lightbulb />
              <span>{hintsRemaining}</span>
            </button>
          </div>
          <h1>{level.title}</h1>
        </div>

        {(isPaused || isShopOpen || isComplete) && (
          <div className="modal-backdrop" role="dialog" aria-modal="true">
            <div className="modal-card">
              {isComplete ? (
                <>
                  <Trophy className="modal-icon" />
                  <h2>Level Clear</h2>
                  <p>
                    {level.objects.length} objects found in {formatTime(elapsedSeconds)}.
                  </p>
                  <button className="primary-action" type="button" onClick={restart}>
                    <RefreshCw size={20} />
                    Play Again
                  </button>
                </>
              ) : isShopOpen ? (
                <>
                  <ShoppingCart className="modal-icon" />
                  <h2>Taru Shop</h2>
                  <p>Boosters unlock after the first level.</p>
                  <button className="primary-action" type="button" onClick={() => setIsShopOpen(false)}>
                    <Play size={20} />
                    Back
                  </button>
                </>
              ) : (
                <>
                  <Pause className="modal-icon" />
                  <h2>Paused</h2>
                  <p>{foundCount} objects found.</p>
                  <div className="modal-actions">
                    <button className="secondary-action" type="button" onClick={restart}>
                      <RefreshCw size={19} />
                      Restart
                    </button>
                    <button className="primary-action" type="button" onClick={() => setIsPaused(false)}>
                      <Play size={20} />
                      Resume
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
