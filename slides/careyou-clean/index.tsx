import { useEffect, useState, type ReactNode } from 'react';
import type { DesignSystem, Page, SlideMeta } from '@open-slide/core';
import { Step, Steps, useSlidePageNumber } from '@open-slide/core';
import doctorParams from './assets/doctor-params-right.jpg';
import doctorPrescribe from './assets/doctor-prescribe.jpg';
import familyAnalytics from './assets/family-analytics.jpg';
import islandMap from './assets/island-map.jpg';
import liveExtend from './assets/live-extend.jpg';
import liveFlex from './assets/live-flex.jpg';
import resultShot from './assets/result.jpg';
import systemArch from './assets/system-architecture.png';
import trainingFlow from './assets/training-flow.png';

export const design: DesignSystem = {
  palette: { bg: '#F7F2EA', text: '#22302F', accent: '#0F766E' },
  fonts: {
    display: '"Songti TC", "Noto Serif TC", "Source Han Serif TC", "PMingLiU", serif',
    body: '"PingFang TC", "Noto Sans TC", "Microsoft JhengHei", sans-serif',
  },
  typeScale: { hero: 100, body: 30 },
  radius: 18,
};

// Extra palette outside the DesignSystem shape.
const amber = '#A8520B';
const amberFill = '#D9822B';
const amberSoft = '#FBEAD3';
const tealSoft = '#E2F0EB';
const tealMid = '#9CCFC2';
const tealDeep = '#0B5A54';
const muted = '#3E4644';
const line = '#E2D8CA';
const card = '#FFFDF8';
const codeBg = '#22302F';
const codeText = '#EDE6DA';
const sky = '#2F6FA8';
const rose = '#B0456A';
const teal = '#0F766E';
const skySoft = '#E4EEF7';
const roseSoft = '#F7E6EC';
const shadow = 'rgba(60, 48, 30, 0.07)';
const mono = '"SF Mono", Menlo, Consolas, monospace';
const mathFont = '"Times New Roman", "Songti TC", serif';
const PAD = 120;

const fill = {
  width: '100%',
  height: '100%',
  fontFamily: 'var(--osd-font-body)',
} as const;

/* ---------- shared chrome ---------- */

const Footer = () => {
  const { current, total } = useSlidePageNumber();
  return (
    <div
      style={{
        position: 'absolute',
        left: PAD,
        right: PAD,
        bottom: 38,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        fontSize: 22,
        color: muted,
        letterSpacing: '0.04em',
      }}
    >
      <span>倍伴練 · 基於 TensorFlow 邊緣端點之即時骨架動態感知系統</span>
      <span style={{ fontFamily: mono }}>
        {String(current).padStart(2, '0')} / {String(total).padStart(2, '0')}
      </span>
    </div>
  );
};

// textWrap 'pretty' keeps CJK lines from ending on a single orphan character.
const Frame = ({ children, bg = 'var(--osd-bg)' }: { children: ReactNode; bg?: string }) => (
  <div style={{ ...fill, textWrap: 'pretty', position: 'relative', background: bg, color: 'var(--osd-text)' }}>
    {children}
    <Footer />
  </div>
);

const Head = ({ eyebrow, title }: { eyebrow: string; title: string }) => (
  <>
    <div
      style={{
        position: 'absolute',
        left: PAD,
        top: 82,
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        fontSize: 28,
        fontWeight: 600,
        color: 'var(--osd-accent)',
        letterSpacing: '0.12em',
      }}
    >
      <span style={{ width: 40, height: 3, background: 'var(--osd-accent)' }} />
      {eyebrow}
    </div>
    <h2
      style={{
        position: 'absolute',
        left: PAD,
        right: PAD,
        top: 122,
        margin: 0,
        fontFamily: 'var(--osd-font-display)',
        fontSize: 60,
        fontWeight: 700,
        lineHeight: 1.25,
        letterSpacing: '0.02em',
      }}
    >
      {title}
    </h2>
  </>
);

const Card = ({ children, style }: { children: ReactNode; style?: React.CSSProperties }) => (
  <div
    style={{
      background: card,
      border: `1px solid ${line}`,
      borderRadius: 'var(--osd-radius)',
      padding: '32px 36px',
      boxShadow: `0 6px 18px ${shadow}`,
      boxSizing: 'border-box',
      ...style,
    }}
  >
    {children}
  </div>
);

const Shot = ({
  src,
  w,
  h,
  alt,
  position = 'center',
}: {
  src: string;
  w: number;
  h: number;
  alt: string;
  position?: string;
}) => (
  <div
    style={{
      width: w,
      height: h,
      borderRadius: 14,
      overflow: 'hidden',
      background: '#fff',
      boxShadow: `0 18px 40px ${shadow}, 0 0 0 1px ${line}`,
      flexShrink: 0,
    }}
  >
    <img
      src={src}
      alt={alt}
      style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: position, display: 'block' }}
    />
  </div>
);

const Pill = ({ children, color = 'var(--osd-accent)', bg = tealSoft }: { children: ReactNode; color?: string; bg?: string }) => (
  <span
    style={{
      display: 'inline-block',
      padding: '6px 18px',
      borderRadius: 999,
      background: bg,
      color,
      fontSize: 24,
      fontWeight: 600,
      letterSpacing: '0.06em',
      whiteSpace: 'nowrap',
    }}
  >
    {children}
  </span>
);

const NumDot = ({ n, size = 52, bg = 'var(--osd-accent)' }: { n: string; size?: number; bg?: string }) => (
  <span
    style={{
      width: size,
      height: size,
      borderRadius: '50%',
      background: bg,
      color: '#fff',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'var(--osd-font-display)',
      fontWeight: 700,
      fontSize: size * 0.5,
      flexShrink: 0,
    }}
  >
    {n}
  </span>
);

const ArrowH = ({
  x,
  y,
  w,
  color = 'var(--osd-accent)',
  dir = 'right',
}: {
  x: number;
  y: number;
  w: number;
  color?: string;
  dir?: 'right' | 'left';
}) => (
  <svg style={{ position: 'absolute', left: x, top: y - 14 }} width={w} height={28}>
    <line x1={dir === 'right' ? 0 : 16} y1={14} x2={dir === 'right' ? w - 16 : w} y2={14} stroke={color} strokeWidth={4} />
    <polygon
      points={dir === 'right' ? `${w - 18},3 ${w},14 ${w - 18},25` : `18,3 0,14 18,25`}
      fill={color}
    />
  </svg>
);

/* ---------- BlazePose 33-point figure ---------- */

const KP: [number, number][] = [
  [210, 92], [222, 80], [230, 79], [238, 80], [198, 80], [190, 79], [182, 80],
  [252, 90], [168, 90], [220, 112], [200, 112],
  [280, 175], [140, 175], [308, 298], [112, 298], [325, 410], [95, 410],
  [352, 440], [68, 440], [340, 462], [80, 462], [310, 448], [110, 448],
  [255, 440], [165, 440], [265, 610], [155, 610], [268, 770], [152, 770],
  [258, 800], [162, 800], [300, 808], [120, 808],
];

const PAIRS: [number, number][] = [
  [0, 1], [0, 4], [1, 2], [2, 3], [3, 7], [4, 5], [5, 6], [6, 8],
  [9, 10], [11, 12], [11, 13], [11, 23], [12, 14], [14, 16], [12, 24],
  [13, 15], [15, 17], [16, 18], [16, 20], [15, 19], [15, 21], [16, 22],
  [17, 19], [18, 20], [23, 25], [23, 24], [24, 26], [25, 27], [26, 28],
  [27, 29], [28, 30], [27, 31], [28, 32], [29, 31], [30, 32],
];

// Label offsets for limb points 11–32: [dx, dy, anchor]
const LABEL: Record<number, [number, number, 'start' | 'end']> = {
  11: [14, -10, 'start'], 12: [-14, -10, 'end'], 13: [16, 4, 'start'], 14: [-16, 4, 'end'],
  15: [14, -6, 'start'], 16: [-14, -6, 'end'], 17: [14, 6, 'start'], 18: [-14, 6, 'end'],
  19: [10, 28, 'start'], 20: [-10, 28, 'end'], 21: [-12, 20, 'end'], 22: [12, 20, 'start'],
  23: [16, -6, 'start'], 24: [-16, -6, 'end'], 25: [16, 6, 'start'], 26: [-16, 6, 'end'],
  27: [16, 2, 'start'], 28: [-16, 2, 'end'], 29: [-12, 26, 'end'], 30: [12, 26, 'start'],
  31: [14, 10, 'start'], 32: [-14, 10, 'end'],
};

const SkeletonFigure = ({
  width,
  height,
  labels = false,
  highlight = [],
  color = teal,
  faint = false,
  points = KP,
  boldHead = false,
  opacity,
}: {
  width: number;
  height: number;
  labels?: boolean;
  highlight?: number[];
  color?: string;
  faint?: boolean;
  points?: [number, number][];
  boldHead?: boolean;
  opacity?: number;
}) => {
  const KP = points;
  const hi = new Set(highlight);
  const headX = KP[0][0];
  const headY = KP[0][1] + 2;
  const neckX = (KP[11][0] + KP[12][0]) / 2;
  const neckY = (KP[11][1] + KP[12][1]) / 2;
  const isHiPair = (a: number, b: number) => hi.has(a) && hi.has(b) && Math.abs(a - b) === 2;
  return (
    <svg
      viewBox="0 0 420 860"
      width={width}
      height={height}
      style={{ opacity: opacity ?? (faint ? 0.32 : 1), display: 'block', overflow: 'visible' }}
    >
      {boldHead ? (
        <>
          <line x1={headX} y1={headY + 66} x2={neckX} y2={neckY} stroke={color} strokeWidth={7} strokeLinecap="round" />
          <ellipse cx={headX} cy={headY} rx={60} ry={70} fill={tealSoft} stroke={color} strokeWidth={6} />
        </>
      ) : (
        <ellipse cx={210} cy={94} rx={58} ry={70} fill="none" stroke={tealMid} strokeWidth={2} strokeDasharray="6 7" />
      )}
      {PAIRS.map(([a, b]) => (
        <line
          key={`${a}-${b}`}
          x1={KP[a][0]}
          y1={KP[a][1]}
          x2={KP[b][0]}
          y2={KP[b][1]}
          stroke={isHiPair(a, b) ? amberFill : a <= 10 && !boldHead ? tealMid : color}
          strokeWidth={isHiPair(a, b) ? 9 : a <= 10 ? (boldHead ? 4 : 2.5) : 5}
          strokeLinecap="round"
        />
      ))}
      {KP.map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={hi.has(i) ? 11 : i <= 10 ? (boldHead ? 7 : 5) : 8}
          fill={hi.has(i) ? amberFill : card}
          stroke={hi.has(i) ? card : i <= 10 && !boldHead ? tealMid : color}
          strokeWidth={3}
        />
      ))}
      {labels &&
        KP.map(([x, y], i) => {
          const l = LABEL[i];
          if (!l) return null;
          return (
            <text
              key={`t${i}`}
              x={x + l[0]}
              y={y + l[1] + 7}
              textAnchor={l[2]}
              fontSize={22}
              fontFamily={mono}
              fontWeight={hi.has(i) ? 700 : 500}
              fill={hi.has(i) ? amber : muted}
            >
              {i}
            </text>
          );
        })}
      {labels && (
        <text x={280} y={40} fontSize={22} fontFamily={mono} fill={muted}>
          0–10
        </text>
      )}
    </svg>
  );
};


/* ---------- animated skeleton (cover + section pages) ---------- */

type Motion = 'squat' | 'raise' | 'abduct' | 'march' | 'wave';

const useClock = () => {
  const [t, setT] = useState(0.35);
  useEffect(() => {
    let id = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      setT(0.35 + (now - t0) / 1000);
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, []);
  return t;
};

const rad = (d: number) => (d * Math.PI) / 180;

// rotate point p around pivot c by deg (screen coords, y down; negative = counter-clockwise on screen)
const rot = (p: [number, number], c: [number, number], deg: number): [number, number] => {
  const dx = p[0] - c[0];
  const dy = p[1] - c[1];
  const k = rad(deg);
  return [c[0] + dx * Math.cos(k) - dy * Math.sin(k), c[1] + dx * Math.sin(k) + dy * Math.cos(k)];
};

// arm chains: shoulder, elbow, wrist, hand points (BlazePose indices)
const ARM_R = { sh: 11, el: 13, hand: [15, 17, 19, 21] }; // figure's left arm = screen right
const ARM_L = { sh: 12, el: 14, hand: [16, 18, 20, 22] }; // figure's right arm = screen left

const poseArm = (P: [number, number][], arm: typeof ARM_R, side: 1 | -1, upper: number, fore: number) => {
  const sh = P[arm.sh];
  P[arm.el] = rot(P[arm.el], sh, -side * upper);
  for (const i of arm.hand) P[i] = rot(P[i], sh, -side * upper);
  const el = P[arm.el];
  for (const i of arm.hand) P[i] = rot(P[i], el, -side * fore);
};

const posePoints = (motion: Motion, w: number, alt: number): [number, number][] => {
  const P = KP.map(([x, y]) => [x, y] as [number, number]);
  // legs / body height
  if (motion === 'squat') {
    const drop = 120 * w;
    for (let i = 0; i <= 24; i++) P[i] = [P[i][0], P[i][1] + drop];
    P[25] = [P[25][0] + 42 * w, P[25][1] + drop * 0.45];
    P[26] = [P[26][0] - 42 * w, P[26][1] + drop * 0.45];
  }
  if (motion === 'march') {
    const lift = [Math.max(0, alt), Math.max(0, -alt)];
    [[25, 27, 29, 31], [26, 28, 30, 32]].forEach(([kn, ...foot], j) => {
      const l = lift[j];
      P[kn] = [P[kn][0], P[kn][1] - 120 * l];
      for (const f of foot) P[f] = [P[f][0], P[f][1] - 150 * l];
    });
  }
  // arms: angles away from hanging-down, outward
  if (motion === 'raise') poseArm(P, ARM_R, 1, 150 * w, 10 * w);
  if (motion === 'abduct') {
    poseArm(P, ARM_R, 1, 135 * w, 0);
    poseArm(P, ARM_L, -1, 135 * w, 0);
  }
  if (motion === 'squat') {
    poseArm(P, ARM_R, 1, 60 * w, 0);
    poseArm(P, ARM_L, -1, 60 * w, 0);
  }
  if (motion === 'wave') poseArm(P, ARM_R, 1, 115, 25 + 22 * alt);
  if (motion === 'march') {
    poseArm(P, ARM_R, 1, 18 * Math.max(0, -alt), 15 * Math.max(0, -alt));
    poseArm(P, ARM_L, -1, 18 * Math.max(0, alt), 15 * Math.max(0, alt));
  }
  return P;
};

const MOTION_HI: Record<Motion, number[]> = {
  squat: [23, 25, 27],
  march: [23, 25, 27, 24, 26, 28],
  raise: [11, 13, 15],
  abduct: [11, 13, 15, 12, 14, 16],
  wave: [11, 13, 15],
};

const AnimatedSkeleton = ({
  motion,
  width,
  height,
  soft = false,
}: {
  motion: Motion;
  width: number;
  height: number;
  soft?: boolean;
}) => {
  const t = useClock();
  const w = (Math.sin((t / 2.8) * Math.PI * 2 - Math.PI / 2) + 1) / 2; // 0..1..0
  const alt = Math.sin((t / 2.4) * Math.PI * 2); // -1..1
  return (
    <SkeletonFigure
      width={width}
      height={height}
      points={posePoints(motion, w, alt)}
      highlight={MOTION_HI[motion]}
      boldHead
      opacity={soft ? 0.6 : 1}
    />
  );
};

const SECTION_MOTION: Record<string, Motion> = { '01': 'raise', '02': 'abduct', '03': 'squat', '04': 'march', '05': 'wave', '06': 'abduct' };

/* ---------- section divider ---------- */

const SectionPage = ({ n, title, q }: { n: string; title: string; q: string }) => (
  <Frame>
    <div style={{ position: 'absolute', right: 150, top: 130 }}>
      <AnimatedSkeleton motion={SECTION_MOTION[n] ?? 'abduct'} width={380} height={778} soft />
    </div>
    <div
      style={{
        position: 'absolute',
        left: 140,
        top: 170,
        fontFamily: 'var(--osd-font-display)',
        fontSize: 260,
        fontWeight: 700,
        lineHeight: 1,
        color: tealMid,
      }}
    >
      {n}
    </div>
    <h2
      style={{
        position: 'absolute',
        left: 140,
        top: 480,
        margin: 0,
        fontFamily: 'var(--osd-font-display)',
        fontSize: 104,
        fontWeight: 700,
        lineHeight: 1.2,
        letterSpacing: '0.04em',
      }}
    >
      {title}
    </h2>
    <p style={{ position: 'absolute', left: 140, top: 660, margin: 0, fontSize: 40, color: muted, lineHeight: 1.5 }}>
      <span style={{ color: amber, fontWeight: 700, marginRight: 18 }}>Q</span>
      {q}
    </p>
  </Frame>
);

/* ---------- cover / thanks shell ---------- */

const TeamBlock = () => (
  <div style={{ fontSize: 32, lineHeight: 1.8 }}>
    <div>
      <span style={{ color: muted, marginRight: 28 }}>指導教授</span>林峰正 老師
    </div>
    <div>
      <span style={{ color: muted, marginRight: 28, letterSpacing: '0.5em' }}>組員</span>
      張溱銍　郭秉庸　魏彣峰　李鈞盛
    </div>
  </div>
);

const HeroShell = ({ children, motion }: { children: ReactNode; motion?: Motion }) => (
  <div style={{ ...fill, position: 'relative', background: 'var(--osd-bg)', color: 'var(--osd-text)' }}>
    <div style={{ position: 'absolute', right: -140, top: -60, width: 920, height: 920, borderRadius: '50%', background: tealSoft }} />
    <div style={{ position: 'absolute', right: 200, top: 140 }}>
      {motion ? (
        <AnimatedSkeleton motion={motion} width={390} height={798} />
      ) : (
        <SkeletonFigure width={390} height={798} highlight={[23, 25, 27]} />
      )}
    </div>
    {children}
  </div>
);

/* ================= 01 問題與做法 ================= */

const Cover: Page = () => (
  <HeroShell motion="squat">
    <div style={{ position: 'absolute', left: 140, top: 150, width: 1100 }}>
      <div style={{ fontSize: 30, color: amber, letterSpacing: '0.18em', fontWeight: 600 }}>
        逢甲大學資訊工程學系 · 專題研究
      </div>
      <h1
        style={{
          margin: '36px 0 0',
          fontFamily: 'var(--osd-font-display)',
          fontSize: 'var(--osd-size-hero)',
          fontWeight: 700,
          lineHeight: 1.22,
          letterSpacing: '0.03em',
        }}
      >
        基於 TensorFlow
        <br />
        邊緣端點之即時
        <br />
        骨架動態感知系統
      </h1>
      <p style={{ margin: '40px 0 0', fontSize: 36, color: muted, lineHeight: 1.5 }}>
        倍伴練：一台 iPad，在家看懂你的復健動作
      </p>
      <div style={{ marginTop: 64 }}>
        <TeamBlock />
      </div>
    </div>
  </HeroShell>
);

const AgendaRow = ({ n, title, desc, core = false }: { n: string; title: string; desc: string; core?: boolean }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: 48,
      height: 108,
      borderBottom: `1px solid ${line}`,
    }}
  >
    <div
      style={{
        width: 110,
        fontFamily: 'var(--osd-font-display)',
        fontSize: 60,
        fontWeight: 700,
        color: core ? 'var(--osd-accent)' : tealMid,
      }}
    >
      {n}
    </div>
    <div style={{ flex: 1 }}>
      <div style={{ fontSize: 46, fontWeight: 700 }}>{title}</div>
    </div>
    {core && (
      <Pill color={amber} bg={amberSoft}>
        技術核心
      </Pill>
    )}
  </div>
);

const Agenda: Page = () => (
  <Frame>
    <Head eyebrow="目錄" title="今天的路線" />
    <div style={{ position: 'absolute', left: PAD, right: PAD, top: 262 }}>
      <AgendaRow n="01" title="問題與做法" desc="居家復健缺什麼、現有方案卡在哪" />
      <AgendaRow n="02" title="邊緣端骨架感知" desc="資料架構、雙模型與 3D 座標、關鍵點、延遲實測" core />
      <AgendaRow n="03" title="從角度到計次" desc="3D 夾角、濾波與選邊、分區計次、品質評分、驗證" core />
      <AgendaRow n="04" title="三端照護與資料設計" desc="三方使用流程、資料庫 ER 模型、角色權限" />
      <AgendaRow n="05" title="小伴：有邊界的 AI" desc="規則引擎＋RAG 檢索、知識與權限邊界" core />
      <AgendaRow n="06" title="市場與結論" desc="市場調查、競品比較、優勢與切入點" />
    </div>
  </Frame>
);

const Stat = ({ value, label, note }: { value: string; label: string; note: string }) => (
  <Card style={{ width: 533, height: 300, padding: '0 44px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
    <div
      style={{
        fontFamily: 'var(--osd-font-display)',
        fontSize: 92,
        fontWeight: 700,
        lineHeight: 1.1,
        color: 'var(--osd-accent)',
      }}
    >
      {value}
    </div>
    <div style={{ fontSize: 36, fontWeight: 700, marginTop: 16 }}>{label}</div>
  </Card>
);

const Background: Page = () => (
  <Frame>
    <Head eyebrow="01 問題與做法" title="居家復健，缺一個在旁邊看的人" />
    <div style={{ position: 'absolute', left: PAD, right: PAD, top: 262, display: 'flex', gap: 40 }}>
      <Stat value="2025" label="台灣進入超高齡社會" note="65 歲以上人口超過 20%" />
      <Stat value="46.5%" label="2070 年高齡人口占比" note="國家發展委員會推估" />
      <Stat value="6.7–10%" label="65 歲以上肌少症盛行率" note="部分日照機構超過 50%" />
    </div>
    <Card
      style={{
        position: 'absolute',
        left: PAD,
        right: PAD,
        top: 602,
        height: 250,
        borderLeft: `10px solid ${amberFill}`,
        padding: '36px 48px',
      }}
    >
      <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 40, fontWeight: 700 }}>
        沒人看著的時候，最常見的是「代償」
      </div>
      <p style={{ margin: '20px 0 0', fontSize: 30, lineHeight: 1.6 }}>
        膝蓋彎不下去，就用腰去湊；看起來有做，其實練錯地方。
        <br />
        代償動作會讓有效作功下降約 <b style={{ color: amber }}>30%–40%</b>，治療師又不可能每天到府。
      </p>
    </Card>
  </Frame>
);

const Barrier = ({
  x,
  n,
  tag,
  title,
  big,
  children,
}: {
  x: number;
  n: string;
  tag: string;
  title: string;
  big?: string;
  children: ReactNode;
}) => (
  <Card style={{ position: 'absolute', left: x, top: 262, width: 533, height: 640, padding: '44px 44px' }}>
    <div
      style={{
        position: 'absolute',
        right: 32,
        bottom: 4,
        fontFamily: 'var(--osd-font-display)',
        fontSize: 140,
        fontWeight: 700,
        lineHeight: 1,
        color: tealSoft,
      }}
    >
      {n}
    </div>
    <Pill color={amber} bg={amberSoft}>
      {tag}
    </Pill>
    <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 46, fontWeight: 700, marginTop: 26 }}>{title}</div>
    {big && (
      <div
        style={{
          fontFamily: 'var(--osd-font-display)',
          fontSize: 88,
          fontWeight: 700,
          color: 'var(--osd-accent)',
          marginTop: 12,
          lineHeight: 1.1,
        }}
      >
        {big}
      </div>
    )}
    <ul style={{ position: 'relative', listStyleType: 'disc', margin: '28px 0 0', paddingLeft: 30, fontSize: 32, lineHeight: 1.65 }}>{children}</ul>
  </Card>
);

const Barriers: Page = () => (
  <Frame>
    <Head eyebrow="01 問題與做法" title="現有方案卡在三個門檻" />
    <Steps>
      <Step>
        <Barrier x={120} n="01" tag="硬體" title="設備太重">
          <li>Kinect、VIVE Tracker、穿戴式感測器</li>
          <li>要買、要空間、要配戴與校正</li>
          <li>一般家庭很難長期擺著用</li>
        </Barrier>
      </Step>
      <Step>
        <Barrier x={693} n="02" tag="隱私" title="影像要上雲">
          <li>雲端分析受網路延遲影響</li>
          <li>在家被拍，影像還要上傳</li>
          <li>隱私是長輩採用居家照護科技的首要障礙</li>
        </Barrier>
      </Step>
      <Step>
        <Barrier x={1266} n="03" tag="語言" title="聽不懂" big="65.9%">
          <li>65 歲以上日常主要說閩南語</li>
          <li>現有 App 語音多半只有國語或英語</li>
        </Barrier>
      </Step>
    </Steps>
  </Frame>
);

const CmpCell = ({ ok, children, w = 337 }: { ok?: boolean; children: ReactNode; w?: number }) => (
  <div
    style={{
      width: w,
      textAlign: 'center',
      fontSize: 30,
      fontWeight: ok === undefined ? 700 : 500,
      color: ok === undefined ? 'var(--osd-text)' : ok ? tealDeep : amber,
    }}
  >
    {ok !== undefined && <span style={{ marginRight: 10 }}>{ok ? '●' : '○'}</span>}
    {children}
  </div>
);

const CmpRow = ({ label, children, head = false }: { label: string; children: ReactNode; head?: boolean }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      height: head ? 84 : 92,
      borderBottom: head ? '2px solid var(--osd-text)' : `1px solid ${line}`,
    }}
  >
    <div style={{ width: 332, fontSize: 30, fontWeight: 700, color: head ? muted : 'var(--osd-text)' }}>{label}</div>
    {children}
  </div>
);

const Compare: Page = () => (
  <Frame>
    <Head eyebrow="01 問題與做法" title="四種方案放在一起比" />
    <div
      style={{
        position: 'absolute',
        left: PAD + 332 + 337 * 3,
        top: 262,
        width: 337,
        height: 552,
        background: tealSoft,
        borderRadius: 16,
      }}
    />
    <div style={{ position: 'absolute', left: PAD, right: PAD, top: 262 }}>
      <CmpRow label="比較項目" head>
        <CmpCell>穿戴式感測器</CmpCell>
        <CmpCell>深度攝影機</CmpCell>
        <CmpCell>雲端影像分析</CmpCell>
        <CmpCell>本系統</CmpCell>
      </CmpRow>
      <CmpRow label="額外硬體">
        <CmpCell ok={false}>需要</CmpCell>
        <CmpCell ok={false}>需要</CmpCell>
        <CmpCell ok>不需要</CmpCell>
        <CmpCell ok>不需要</CmpCell>
      </CmpRow>
      <CmpRow label="影像離開裝置">
        <CmpCell ok>無影像</CmpCell>
        <CmpCell ok>否</CmpCell>
        <CmpCell ok={false}>是</CmpCell>
        <CmpCell ok>否</CmpCell>
      </CmpRow>
      <CmpRow label="回饋延遲">
        <CmpCell ok>低</CmpCell>
        <CmpCell ok>低</CmpCell>
        <CmpCell ok={false}>受網路影響</CmpCell>
        <CmpCell ok>低</CmpCell>
      </CmpRow>
      <CmpRow label="居家建置成本">
        <CmpCell ok={false}>高</CmpCell>
        <CmpCell ok={false}>高</CmpCell>
        <CmpCell ok>低</CmpCell>
        <CmpCell ok>低</CmpCell>
      </CmpRow>
      <CmpRow label="配戴或架設負擔">
        <CmpCell ok={false}>配戴與校正</CmpCell>
        <CmpCell ok={false}>預留空間</CmpCell>
        <CmpCell ok>無</CmpCell>
        <CmpCell ok>無</CmpCell>
      </CmpRow>
    </div>
    <p
      style={{
        position: 'absolute',
        left: PAD,
        right: PAD,
        top: 860,
        margin: 0,
        fontFamily: 'var(--osd-font-display)',
        fontSize: 34,
        fontWeight: 700,
      }}
    >
      能同時做到右邊這一欄的做法只有一種：在使用者自己的裝置上推論，也就是
      <span style={{ color: 'var(--osd-accent)' }}>邊緣運算</span>。
    </p>
  </Frame>
);

const Principle = ({ n, title, body, solves }: { n: string; title: string; body: string; solves: string }) => (
  <Card style={{ width: 533, height: 360, padding: '40px 42px' }}>
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <NumDot n={n} size={56} />
      <Pill color={amber} bg={amberSoft}>
        解決{solves}
      </Pill>
    </div>
    <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 44, fontWeight: 700, marginTop: 22 }}>{title}</div>
    <p style={{ margin: '14px 0 0', fontSize: 32, lineHeight: 1.55 }}>{body}</p>
  </Card>
);

const Chip = ({ children }: { children: ReactNode }) => (
  <span
    style={{
      padding: '12px 26px',
      borderRadius: 999,
      background: card,
      border: `2px solid ${tealMid}`,
      fontSize: 32,
      whiteSpace: 'nowrap',
    }}
  >
    {children}
  </span>
);

const Approach: Page = () => (
  <Frame>
    <Head eyebrow="01 問題與做法" title="我們的做法：一台平板，三個原則" />
    <div style={{ position: 'absolute', left: PAD, right: PAD, top: 262, display: 'flex', gap: 40 }}>
      <Principle n="1" title="只用一台平板" body="iPad 前鏡頭就好，不接深度攝影機，也不戴感測器。" solves="硬體門檻" />
      <Principle n="2" title="影像不出裝置" body="偵測、角度、計次都在 iPad 上做，雲端只收結果。" solves="隱私門檻" />
      <Principle n="3" title="看得懂、聽得懂" body="大字、大按鈕、高對比，國語與台語語音教練。" solves="語言門檻" />
    </div>
    <Card
      style={{
        position: 'absolute',
        left: PAD,
        right: PAD,
        top: 668,
        height: 210,
        padding: '0 44px',
        display: 'flex',
        alignItems: 'center',
        gap: 44,
      }}
    >
      <div style={{ flexShrink: 0, width: 170 }}>
        <div style={{ fontSize: 24, color: muted, letterSpacing: '0.1em' }}>研究範圍</div>
        <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 40, fontWeight: 700, color: amber, marginTop: 6 }}>
          六個動作
        </div>
      </div>
      <div style={{ width: 2, alignSelf: 'stretch', margin: '44px 0', background: line }} />
      <div style={{ flex: 1, display: 'flex', justifyContent: 'space-between' }}>
        <Chip>膝關節屈伸</Chip>
        <Chip>坐姿膝伸直</Chip>
        <Chip>坐到站</Chip>
        <Chip>半蹲起</Chip>
        <Chip>橋式</Chip>
        <Chip>肩關節外展</Chip>
      </div>
    </Card>
  </Frame>
);

/* ================= 02 邊緣端骨架感知 ================= */

const Sec01: Page = () => <SectionPage n="01" title="問題與做法" q="居家復健，到底卡在哪裡？" />;
const Sec02: Page = () => <SectionPage n="02" title="邊緣端骨架感知" q="影像不出裝置，要怎麼做到即時？" />;

const FlowBox = ({ n, title, sub }: { n: string; title: string; sub: string }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: 22,
      height: 88,
      padding: '0 24px',
      borderRadius: 14,
      background: card,
      border: `1px solid ${line}`,
      boxSizing: 'border-box',
    }}
  >
    <NumDot n={n} size={44} />
    <div>
      <div style={{ fontSize: 30, fontWeight: 700, lineHeight: 1.2 }}>{title}</div>
    </div>
  </div>
);

const Down = () => (
  <div style={{ height: 24, display: 'flex', justifyContent: 'center', color: tealMid, fontSize: 22, lineHeight: '24px' }}>
    ▼
  </div>
);

const CloudRow = ({ name, desc }: { name: string; desc: string }) => (
  <div style={{ display: 'flex', alignItems: 'baseline', gap: 20, padding: '14px 0', borderBottom: `1px solid ${line}` }}>
    <span style={{ fontFamily: mono, fontSize: 24, fontWeight: 700, width: 250, flexShrink: 0 }}>{name}</span>
    <span style={{ fontSize: 28, color: muted }}>{desc}</span>
  </div>
);

const Architecture: Page = () => (
  <Frame>
    <Head eyebrow="02 邊緣端骨架感知" title="資料架構：iPad 算，雲端只收結果" />
    <Card
      style={{
        position: 'absolute',
        left: PAD,
        top: 250,
        width: 740,
        height: 712,
        background: tealSoft,
        border: `2px solid ${tealMid}`,
        padding: '30px 36px',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 24 }}>
        <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 38, fontWeight: 700 }}>iPad 裝置端</span>
        <Pill color="#fff" bg="var(--osd-accent)">
          影像只在這裡
        </Pill>
      </div>
      <FlowBox n="1" title="前鏡頭影像" sub="getUserMedia · 1280×720" />
      <Down />
      <FlowBox n="2" title="BlazePose Full 推論" sub="33 個關鍵點 ＋ 3D 世界座標" />
      <Down />
      <FlowBox n="3" title="關節角度訊號" sub="3D 夾角 · 中位數 · One-Euro" />
      <Down />
      <FlowBox n="4" title="計次與品質" sub="分區計次 · 四項品質分數" />
      <Down />
      <FlowBox n="5" title="本機快取＋待同步佇列" sub="斷線先存，恢復後補傳" />
    </Card>

    <div style={{ position: 'absolute', left: 880, top: 470, width: 260, textAlign: 'center' }}>
      <div style={{ fontSize: 28, fontWeight: 700, color: amber }}>只上傳訓練結果</div>
    </div>
    <ArrowH x={880} y={560} w={260} color={amberFill} />
    <ArrowH x={880} y={660} w={260} dir="left" />
    <div style={{ position: 'absolute', left: 880, top: 684, width: 260, textAlign: 'center' }}>
      <div style={{ fontSize: 28, fontWeight: 700, color: 'var(--osd-accent)' }}>處方即時同步</div>
    </div>

    <Card style={{ position: 'absolute', left: 1160, top: 250, width: 640, height: 330, padding: '30px 36px' }}>
      <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 38, fontWeight: 700, marginBottom: 10 }}>
        Firebase 雲端
      </div>
      <CloudRow name="Authentication" desc="帳號與身分" />
      <CloudRow name="Security Rules" desc="依身分限制讀寫" />
      <CloudRow name="Cloud Firestore" desc="處方、紀錄、訊息" />
    </Card>

    <div
      style={{
        position: 'absolute',
        left: 1160,
        top: 610,
        width: 640,
        height: 352,
        boxSizing: 'border-box',
        background: codeBg,
        borderRadius: 'var(--osd-radius)',
        padding: '26px 34px',
        color: codeText,
        fontFamily: mono,
        fontSize: 27,
        lineHeight: 1.45,
      }}
    >
      <div style={{ fontFamily: 'var(--osd-font-body)', fontSize: 24, color: tealMid, marginBottom: 10 }}>
        一次訓練上傳的內容（範例）
      </div>
      <div style={{ whiteSpace: 'pre' }}>{'{'}</div>
      <div style={{ whiteSpace: 'pre' }}>{'  "exerciseId": "bridge",'}</div>
      <div style={{ whiteSpace: 'pre' }}>{'  "stars": 2, "quality": 86,'}</div>
      <div style={{ whiteSpace: 'pre' }}>{'  "validReps": 10, "invalidReps": 1,'}</div>
      <div style={{ whiteSpace: 'pre' }}>{'  "metrics": { "rom": 92, … },'}</div>
      <div style={{ whiteSpace: 'pre' }}>{'  "durationSec": 65, "painLevel": 2'}</div>
      <div style={{ whiteSpace: 'pre' }}>{'}'}</div>
    </div>
  </Frame>
);

const KV = ({ k, v }: { k: string; v: ReactNode }) => (
  <div style={{ display: 'flex', gap: 24, padding: '15px 0', borderBottom: `1px solid ${line}`, alignItems: 'baseline' }}>
    <span style={{ width: 150, flexShrink: 0, fontSize: 24, color: muted }}>{k}</span>
    <span style={{ fontSize: 28, lineHeight: 1.4 }}>{v}</span>
  </div>
);

const ModelCard = ({
  x,
  role,
  roleColor,
  roleBg,
  name,
  sub,
  children,
}: {
  x: number;
  role: string;
  roleColor: string;
  roleBg: string;
  name: string;
  sub: string;
  children: ReactNode;
}) => (
  <Card style={{ position: 'absolute', left: x, top: 250, width: 820, height: 620, padding: '34px 44px' }}>
    <Pill color={roleColor} bg={roleBg}>
      {role}
    </Pill>
    <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 50, fontWeight: 700, marginTop: 18 }}>{name}</div>
    {children}
  </Card>
);

const Models: Page = () => (
  <Frame>
    <Head eyebrow="02 邊緣端骨架感知" title="兩個模型：BlazePose 為主，MoveNet 備援" />
    <ModelCard x={PAD} role="主模型" roleColor="#fff" roleBg="var(--osd-accent)" name="BlazePose Full" sub="細節多，適合全身復健動作">
      <KV k="關鍵點" v="33 點＋3D 世界座標（公尺）" />
      <KV k="執行環境" v="MediaPipe runtime（WebAssembly）" />
      <KV k="模型來源" v="pose_landmark_full.tflite（隨 App 打包）" />
      <KV k="平滑" v={<code style={{ fontFamily: mono, fontSize: 30 }}>enableSmoothing: true</code>} />
      <KV k="使用時機" v="預設使用" />
    </ModelCard>
    <ModelCard x={980} role="備援" roleColor={amber} roleBg={amberSoft} name="MoveNet Lightning" sub="點少但輕，啟動快">
      <KV k="關鍵點" v="17 點，只有 2D 影像座標" />
      <KV k="執行環境" v="TensorFlow.js WebGL，不支援時退 CPU" />
      <KV k="模型來源" v="SinglePose Lightning，預設自 TF Hub 載入" />
      <KV k="平滑" v={<code style={{ fontFamily: mono, fontSize: 30 }}>enableSmoothing: true</code>} />
      <KV k="使用時機" v="BlazePose 健康檢查沒通過時接手" />
    </ModelCard>
  </Frame>
);

const Group = ({ color, range, name, desc }: { color: string; range: string; name: string; desc: string }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 24, height: 92, borderBottom: `1px solid ${line}` }}>
    <span style={{ width: 26, height: 26, borderRadius: '50%', background: color, flexShrink: 0 }} />
    <span style={{ width: 150, fontFamily: mono, fontSize: 30, fontWeight: 700 }}>{range}</span>
    <span style={{ width: 240, fontFamily: 'var(--osd-font-display)', fontSize: 34, fontWeight: 700 }}>{name}</span>
  </div>
);

const TripletRow = ({ joint, left, right, meaning, head = false }: { joint: string; left: string; right: string; meaning: string; head?: boolean }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      height: head ? 58 : 80,
      borderBottom: head ? '2px solid var(--osd-text)' : `1px solid ${line}`,
      fontSize: head ? 24 : 30,
      color: head ? muted : 'var(--osd-text)',
      fontWeight: head ? 600 : 400,
    }}
  >
    <span style={{ width: 240, fontWeight: 700, color: head ? muted : 'var(--osd-text)' }}>{joint}</span>
    <span style={{ width: 290, fontFamily: head ? undefined : mono, color: head ? muted : amber, fontWeight: head ? 600 : 700 }}>{left}</span>
    <span style={{ width: 290, fontFamily: head ? undefined : mono }}>{right}</span>
    <span>{meaning}</span>
  </div>
);

const Keypoints: Page = () => (
  <Frame>
    <Head eyebrow="02 邊緣端骨架感知" title="BlazePose 的 33 個關鍵點" />
    <div style={{ position: 'absolute', left: 170, top: 250 }}>
      <SkeletonFigure width={352} height={720} labels highlight={[23, 25, 27]} />
    </div>
    <div style={{ position: 'absolute', left: 700, right: PAD, top: 262 }}>
      <Group color={tealMid} range="0–10" name="臉部" desc="鼻、眼、耳、嘴角" />
      <Group color="#0F766E" range="11–22" name="上肢與手" desc="肩、肘、腕、小指、食指、拇指" />
      <Group color={amberFill} range="23–32" name="下肢與足" desc="髖、膝、踝、腳跟、腳尖" />
      <div style={{ fontSize: 30, color: amber, fontWeight: 700, marginTop: 48, marginBottom: 8 }}>
        復健計算用到的三點組（A–B–C，B 是角度頂點）
      </div>
      <TripletRow head joint="關節" left="左側" right="右側" meaning="三點" />
      <TripletRow joint="膝關節" left="23 – 25 – 27" right="24 – 26 – 28" meaning="髖–膝–踝" />
      <TripletRow joint="髖關節" left="11 – 23 – 25" right="12 – 24 – 26" meaning="肩–髖–膝" />
      <TripletRow joint="肩關節" left="23 – 11 – 13" right="24 – 12 – 14" meaning="髖–肩–肘" />
    </div>
  </Frame>
);

/* ================= 03 從角度到計次 ================= */

const Sec03: Page = () => <SectionPage n="03" title="從角度到計次" q="33 個點，怎麼變成一次「有效」的動作？" />;

const Vec = ({ children }: { children: ReactNode }) => (
  <b style={{ fontStyle: 'italic', fontFamily: mathFont }}>{children}</b>
);

const ViewRow = ({ label, a, b, c, head = false, hi = false }: { label: string; a: string; b: string; c: string; head?: boolean; hi?: boolean }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      height: head ? 56 : 68,
      borderBottom: head ? '2px solid var(--osd-text)' : `1px solid ${line}`,
      background: hi ? tealSoft : 'transparent',
      fontSize: head ? 22 : 28,
      color: head ? muted : 'var(--osd-text)',
      fontWeight: head ? 600 : 400,
    }}
  >
    <span style={{ width: 300, paddingLeft: 14, fontWeight: head ? 600 : 700 }}>{label}</span>
    {[a, b, c].map((v, i) => (
      <span key={i} style={{ width: 240, textAlign: 'center', fontFamily: head ? undefined : mono, fontWeight: hi ? 700 : undefined, color: hi ? tealDeep : undefined }}>
        {v}
      </span>
    ))}
  </div>
);

const JointAngle: Page = () => (
  <Frame>
    <Head eyebrow="03 從角度到計次" title="關節角度：改用 3D 世界座標" />
    <svg style={{ position: 'absolute', left: 120, top: 250 }} width={620} height={700}>
      <defs>
        <marker id="ah" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill={amberFill} />
        </marker>
      </defs>
      <line x1={250} y1={110} x2={390} y2={380} stroke={tealMid} strokeWidth={26} strokeLinecap="round" />
      <line x1={390} y1={380} x2={240} y2={630} stroke={tealMid} strokeWidth={26} strokeLinecap="round" />
      <line x1={390} y1={380} x2={262} y2={133} stroke={amberFill} strokeWidth={5} markerEnd="url(#ah)" />
      <line x1={390} y1={380} x2={254} y2={607} stroke={amberFill} strokeWidth={5} markerEnd="url(#ah)" />
      <path d="M344 291 A100 100 0 0 0 339 466" fill="none" stroke="#0F766E" strokeWidth={5} />
      <circle cx={250} cy={110} r={16} fill="#0F766E" />
      <circle cx={390} cy={380} r={16} fill="#0F766E" />
      <circle cx={240} cy={630} r={16} fill="#0F766E" />
      <text x={300} y={392} fontSize={42} fontFamily={mathFont} fontStyle="italic" fill="#0F766E">
        θ
      </text>
      <text x={286} y={100} fontSize={30} fill="#22302F" fontWeight={700}>
        A 髖（23）
      </text>
      <text x={420} y={392} fontSize={30} fill="#22302F" fontWeight={700}>
        B 膝（25）
      </text>
      <text x={276} y={660} fontSize={30} fill="#22302F" fontWeight={700}>
        C 踝（27）
      </text>
      <text x={330} y={240} fontSize={30} fontFamily={mathFont} fontStyle="italic" fontWeight={700} fill={amber}>
        u
      </text>
      <text x={330} y={540} fontSize={30} fontFamily={mathFont} fontStyle="italic" fontWeight={700} fill={amber}>
        v
      </text>
    </svg>
    <div style={{ position: 'absolute', left: 780, right: PAD, top: 262 }}>
      <Card style={{ marginTop: 22, padding: '24px 36px', background: tealSoft, border: `2px solid ${tealMid}` }}>
        <div style={{ fontSize: 24, color: 'var(--osd-accent)', fontWeight: 700, marginBottom: 8 }}>程式實作：2D、3D 同一條公式</div>
        <div style={{ fontFamily: mathFont, fontSize: 48, fontWeight: 700 }}>
          θ = atan2( |<Vec>u</Vec> × <Vec>v</Vec>| , <Vec>u</Vec> · <Vec>v</Vec> )
        </div>
      </Card>
      <div style={{ fontSize: 30, fontWeight: 700, color: amber, marginTop: 36, marginBottom: 6 }}>
        為什麼改 3D：坐姿膝伸直的角度誤差（RMSE，度）
      </div>
      <ViewRow head label="鏡頭視角" a="正面 0°" b="斜 30°" c="側面 90°" />
      <ViewRow label="2D 影像座標" a="43.5" b="11.0" c="1.2" />
      <ViewRow hi label="3D 世界座標" a="1.6" b="1.4" c="1.4" />
    </div>
  </Frame>
);

const Layer = ({ y, n, title, body, code }: { y: number; n: string; title: string; body: string; code: string }) => (
  <div
    style={{
      position: 'absolute',
      left: PAD,
      right: PAD,
      top: y,
      height: 150,
      display: 'flex',
      alignItems: 'center',
      gap: 36,
      borderBottom: `1px solid ${line}`,
    }}
  >
    <span style={{ width: 90, fontFamily: 'var(--osd-font-display)', fontSize: 72, fontWeight: 700, color: tealMid }}>{n}</span>
    <div style={{ flex: 1 }}>
      <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 38, fontWeight: 700 }}>{title}</div>
      <div style={{ fontSize: 32, color: muted, marginTop: 8 }}>{body}</div>
    </div>
    <code
      style={{
        fontFamily: mono,
        fontSize: 28,
        padding: '10px 20px',
        borderRadius: 10,
        background: amberSoft,
        color: amber,
        whiteSpace: 'nowrap',
      }}
    >
      {code}
    </code>
  </div>
);

const AngleSignal: Page = () => (
  <Frame>
    <Head eyebrow="03 從角度到計次" title="角度訊號：去突波、去抖動、追對邊" />
    <Steps>
      <Step>
        <Layer y={262} n="1" title="信心值門檻" body="三個點裡最低的可見度低於 0.15 就不算；低於 0.5 標成「量得不可靠」" code="score ≥ 0.15" />
      </Step>
      <Step>
        <Layer y={430} n="2" title="三點中位數去突波" body="單一影格的關鍵點飛掉，直接被前後兩格換掉，代價是延遲一格" code="Median3" />
      </Step>
      <Step>
        <Layer y={598} n="3" title="One-Euro 濾波去抖動" body="截止頻率隨速度升高：靜止時壓抖動，動起來不拖尾" code="fc = 1.5 Hz + 0.02·|v|" />
      </Step>
      <Step>
        <Layer y={766} n="4" title="追在動的那一側" body="另一側 2 秒內擺動 ≥ 15°、這側 < 8° 才換邊；換邊後計次重新同步" code="excursion ≥ 15°" />
      </Step>
    </Steps>
  </Frame>
);

const Rule = ({ children }: { children: ReactNode }) => (
  <li style={{ marginBottom: 14 }}>{children}</li>
);

const HandRaise: Page = () => (
  <Frame>
    <Head eyebrow="03 從角度到計次" title="舉手開始：不用碰螢幕" />
    <svg style={{ position: 'absolute', left: 140, top: 250 }} width={620} height={700}>
      <circle cx={310} cy={250} r={62} fill="none" stroke={tealMid} strokeWidth={5} />
      <line x1={200} y1={380} x2={420} y2={380} stroke="#0F766E" strokeWidth={8} strokeLinecap="round" />
      <line x1={200} y1={380} x2={220} y2={640} stroke="#0F766E" strokeWidth={8} strokeLinecap="round" />
      <line x1={420} y1={380} x2={400} y2={640} stroke="#0F766E" strokeWidth={8} strokeLinecap="round" />
      <line x1={200} y1={380} x2={150} y2={520} stroke="#0F766E" strokeWidth={8} strokeLinecap="round" />
      <line x1={150} y1={520} x2={160} y2={640} stroke="#0F766E" strokeWidth={8} strokeLinecap="round" />
      <line x1={420} y1={380} x2={500} y2={250} stroke={amberFill} strokeWidth={10} strokeLinecap="round" />
      <line x1={500} y1={250} x2={520} y2={110} stroke={amberFill} strokeWidth={10} strokeLinecap="round" />
      <circle cx={420} cy={380} r={13} fill="#fff" stroke="#0F766E" strokeWidth={5} />
      <circle cx={500} cy={250} r={13} fill="#fff" stroke={amberFill} strokeWidth={5} />
      <circle cx={520} cy={110} r={15} fill={amberFill} />
      <line x1={40} y1={350} x2={600} y2={350} stroke={amber} strokeWidth={3} strokeDasharray="10 8" />
      <text x={40} y={338} fontSize={24} fill={amber} fontFamily={mono}>
        肩膀 y − 30
      </text>
      <text x={430} y={96} fontSize={26} fill={amber} fontWeight={700}>
        手腕
      </text>
      <text x={516} y={262} fontSize={24} fill={muted}>
        手肘
      </text>
      <text x={430} y={412} fontSize={24} fill={muted}>
        肩膀
      </text>
    </svg>
    <div style={{ position: 'absolute', left: 860, right: PAD, top: 262 }}>
      <ul style={{ listStyleType: 'disc', margin: 0, paddingLeft: 34, fontSize: 30, lineHeight: 1.5 }}>
        <Rule>
          手腕比肩膀高 30 px 以上（<code style={{ fontFamily: mono, fontSize: 30 }}>wrist.y &lt; shoulder.y − 30</code>）
        </Rule>
        <Rule>手腕比手肘低不超過 20 px，代表手臂是舉起來的</Rule>
        <Rule>同一隻手持續累計，到 1500 ms 自動開始</Rule>
        <Rule>中途放下或換手，計時歸零</Rule>
      </ul>
      <div style={{ marginTop: 26 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 28, color: muted }}>
          <span>確認進度</span>
          <span style={{ color: amber, fontWeight: 700 }}>0.9 / 1.5 秒</span>
        </div>
        <div style={{ height: 18, borderRadius: 999, background: line, marginTop: 10 }}>
          <div style={{ width: '60%', height: '100%', borderRadius: 999, background: amberFill }} />
        </div>
      </div>
      <Card style={{ marginTop: 40, padding: '26px 34px', background: tealSoft, border: `2px solid ${tealMid}` }}>
        <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700 }}>為什麼用舉手？</div>
        <p style={{ margin: '10px 0 0', fontSize: 31, lineHeight: 1.55 }}>
          長輩站好位置後不用再走回來按螢幕；架鏡頭、走位的過程也不會被誤算成動作。
        </p>
      </Card>
    </div>
  </Frame>
);

const Tick = ({ deg, label }: { deg: number; label?: string }) => {
  const x = 120 + (deg - 60) * 14;
  const align = deg === 60 ? 'left' : deg === 180 ? 'right' : 'center';
  const left = align === 'left' ? x : align === 'right' ? x - 120 : x - 60;
  return (
    <div style={{ position: 'absolute', left, top: 404, width: 120, textAlign: align, fontFamily: mono, fontSize: 24, color: muted }}>
      {label ?? `${deg}°`}
    </div>
  );
};

const Node = ({ x, w, title, sub }: { x: number; w: number; title: string; sub: string }) => (
  <Card style={{ position: 'absolute', left: x, top: 480, width: w, height: 170, padding: '28px 30px' }}>
    <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 40, fontWeight: 700 }}>{title}</div>
    <div style={{ fontSize: 27, color: muted, marginTop: 8, fontFamily: sub.includes('=') ? mono : undefined }}>{sub}</div>
  </Card>
);

const Outcome = ({ x, good, title, body }: { x: number; good: boolean; title: string; body: string }) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: 700,
      width: 820,
      height: 230,
      boxSizing: 'border-box',
      borderRadius: 'var(--osd-radius)',
      background: good ? tealSoft : amberSoft,
      border: `3px solid ${good ? 'var(--osd-accent)' : amberFill}`,
      padding: '30px 40px',
    }}
  >
    <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 40, fontWeight: 700, color: good ? tealDeep : amber }}>{title}</div>
    <p style={{ margin: '14px 0 0', fontSize: 32, lineHeight: 1.55 }}>{body}</p>
  </div>
);

const ZTick = ({ deg, align }: { deg: number; align: 'left' | 'right' }) => {
  const x = 120 + (deg - 60) * 14;
  return (
    <div
      style={{
        position: 'absolute',
        left: align === 'left' ? x + 4 : x - 124,
        top: 404,
        width: 120,
        textAlign: align,
        fontFamily: mono,
        fontSize: 24,
        color: muted,
      }}
    >
      {deg}°
    </div>
  );
};

const Zone = ({ from, to, bg, color, hatch = false, round, children }: { from: number; to: number; bg: string; color: string; hatch?: boolean; round?: string; children?: ReactNode }) => (
  <div
    style={{
      position: 'absolute',
      left: 120 + (from - 60) * 14,
      top: 316,
      width: (to - from) * 14,
      height: 64,
      background: hatch ? `repeating-linear-gradient(135deg, ${bg} 0 8px, transparent 8px 14px)` : bg,
      borderRadius: round,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 32,
      fontWeight: 700,
      color,
    }}
  >
    {children}
  </div>
);

const RepSegment: Page = () => (
  <Frame>
    <Head eyebrow="03 從角度到計次" title="計次：分區、遲滯、確認" />
    <Zone from={60} to={126} bg={tealSoft} color={tealDeep} round="14px 0 0 14px">
      彎曲區
    </Zone>
    <Zone from={126} to={130} bg={tealMid} color={tealDeep} hatch />
    <Zone from={130} to={145} bg={line} color={muted}>
      <span style={{ fontSize: 28, fontWeight: 400 }}>中間地帶</span>
    </Zone>
    <Zone from={145} to={149} bg={amberFill} color={amber} hatch />
    <Zone from={149} to={180} bg={amberSoft} color={amber} round="0 14px 14px 0">
      伸直區
    </Zone>
    <Tick deg={60} />
    <Tick deg={90} />
    <Tick deg={110} label="110° flexed" />
    <ZTick deg={126} align="right" />
    <ZTick deg={130} align="left" />
    <ZTick deg={145} align="right" />
    <ZTick deg={149} align="left" />
    <Tick deg={165} label="165° ext." />
    <Tick deg={180} />
    <Steps>
      <Step>
        <Node x={120} w={540} title="遲滯" sub="進彎曲區 ≤ 126°，超過 130° 才算離開" />
        <Node x={690} w={540} title="確認" sub="連續 2 格都在新區域，才算換區" />
        <Node x={1260} w={540} title="最短間隔" sub="兩次計次至少相隔 600 ms" />
      </Step>
      <Step>
        <Outcome x={120} good title="到過彎曲區、回到伸直區 → +1" body="進伸直區那一刻計次、語音報數；等動作停下來，再整理這一下的完整軌跡。" />
        <Outcome x={980} good={false} title="沒到目標就折返 → 記成「嘗試」" body="走過中間地帶四成以上、持續 0.4 秒以上：不計次，但列入評分並語音提醒。" />
      </Step>
    </Steps>
  </Frame>
);

const ProofCaption = ({ x, w, state, line1, line2 }: { x: number; w: number; state: string; line1: string; line2: string }) => (
  <div style={{ position: 'absolute', left: x, top: 830, width: w }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      <Pill>{state}</Pill>
      <span style={{ fontFamily: mono, fontSize: 30, fontWeight: 700 }}>{line1}</span>
    </div>
    <div style={{ fontSize: 30, color: muted, marginTop: 14 }}>{line2}</div>
  </div>
);

const LiveProof: Page = () => (
  <Frame>
    <Head eyebrow="03 從角度到計次" title="實機對照：同一組半蹲起的兩個瞬間" />
    <div style={{ position: 'absolute', left: PAD, top: 262 }}>
      <Shot src={liveExtend} w={783} h={540} alt="膝關節伸直 180 度，標準動作加一次" />
    </div>
    <div style={{ position: 'absolute', left: 958, top: 262 }}>
      <Shot src={liveFlex} w={842} h={540} alt="膝關節彎曲 125 度，保持彎曲準備伸直" />
    </div>
    <ProofCaption x={PAD} w={783} state="伸直" line1="θ = 180° ≥ 149°" line2="這一下到過彎曲區 → 「標準動作！+1 次」（7/10）" />
    <ProofCaption x={958} w={842} state="彎曲" line1="θ = 125° ≤ 126°" line2="進入彎曲區，回到伸直區才算這一下（5/10）" />
  </Frame>
);

const RxRow = ({ name, joint, flex, ext, tol, head = false, hi = false }: { name: string; joint: string; flex: string; ext: string; tol: string; head?: boolean; hi?: boolean }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      height: head ? 62 : 74,
      borderBottom: head ? '2px solid var(--osd-text)' : `1px solid ${line}`,
      fontSize: head ? 24 : 30,
      color: head ? muted : 'var(--osd-text)',
      fontWeight: head ? 600 : 400,
      background: hi ? tealSoft : 'transparent',
    }}
  >
    <span style={{ width: 280, paddingLeft: 16, fontWeight: head ? 600 : 700 }}>{name}</span>
    <span style={{ width: 160 }}>{joint}</span>
    <span style={{ width: 190, fontFamily: head ? undefined : mono }}>{flex}</span>
    <span style={{ width: 190, fontFamily: head ? undefined : mono }}>{ext}</span>
    <span style={{ width: 160, fontFamily: head ? undefined : mono }}>{tol}</span>
  </div>
);

const Prescription: Page = () => (
  <Frame>
    <Head eyebrow="03 從角度到計次" title="處方就是參數" />
    <div style={{ position: 'absolute', left: PAD, top: 262, width: 990 }}>
      <RxRow head name="動作" joint="關節" flex="彎曲 flexed" ext="伸直 extended" tol="容許 tol" />
      <RxRow hi name="膝關節屈伸" joint="膝" flex="95°" ext="160°" tol="±18°" />
      <RxRow name="坐姿膝伸直" joint="膝" flex="100°" ext="165°" tol="±18°" />
      <RxRow name="坐到站" joint="髖" flex="100°" ext="168°" tol="±16°" />
      <RxRow name="半蹲起" joint="膝" flex="110°" ext="165°" tol="±16°" />
      <RxRow name="橋式" joint="髖" flex="135°" ext="172°" tol="±14°" />
      <RxRow name="肩關節外展" joint="肩" flex="25°" ext="80°" tol="±15°" />
    </div>
    <div style={{ position: 'absolute', left: 1160, top: 262 }}>
      <Shot src={doctorParams} w={640} h={422} alt="醫師端個人化訓練參數：膝關節屈伸 95 到 160 度，容許 18 度" />
    </div>
    <div
      style={{
        position: 'absolute',
        left: PAD,
        right: PAD,
        top: 842,
        padding: '26px 40px',
        borderRadius: 'var(--osd-radius)',
        background: tealSoft,
        borderLeft: '10px solid var(--osd-accent)',
        fontFamily: 'var(--osd-font-display)',
        fontSize: 34,
        fontWeight: 700,
        color: tealDeep,
      }}
    >
      存檔 → Firestore → 病患端即時同步，下一次訓練就用新的門檻。
    </div>
  </Frame>
);

const PartRow = ({ name, w, desc }: { name: string; w: string; desc: string }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 18, height: 92, borderBottom: `1px solid ${line}` }}>
    <span style={{ width: 130, fontSize: 30, fontWeight: 700 }}>{name}</span>
    <span style={{ width: 76, fontFamily: mono, fontSize: 28, fontWeight: 700, color: 'var(--osd-accent)' }}>{w}</span>
    <span style={{ fontSize: 28, color: muted }}>{desc}</span>
  </div>
);

const QRow = ({ name, score, stars, hi = false }: { name: string; score: string; stars: string; hi?: boolean }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      height: 78,
      borderBottom: `1px solid ${line}`,
      background: hi ? amberSoft : 'transparent',
      padding: '0 12px',
    }}
  >
    <span style={{ flex: 1, fontSize: 30, color: hi ? amber : 'var(--osd-text)', fontWeight: hi ? 700 : 400 }}>{name}</span>
    <span style={{ width: 90, textAlign: 'right', fontFamily: mono, fontSize: 32, fontWeight: 700 }}>{score}</span>
    <span style={{ width: 150, textAlign: 'right', fontSize: 30, color: amberFill, letterSpacing: '0.08em' }}>{stars}</span>
  </div>
);

const Quality: Page = () => (
  <Frame>
    <Head eyebrow="03 從角度到計次" title="品質分數：拆成四個看得懂的分項" />
    <Card style={{ position: 'absolute', left: PAD, top: 262, width: 820, height: 660, padding: '38px 44px' }}>
      <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 40, fontWeight: 700, marginBottom: 10 }}>每一下的四個分項</div>
      <PartRow name="活動度" w="40%" desc="處方角度範圍涵蓋了多少（留 5° 誤差）" />
      <PartRow name="節奏" w="20%" desc="單程 ≥ 1 秒滿分，≤ 0.3 秒 0 分" />
      <PartRow name="平順度" w="20%" desc="速度曲線的 SPARC，≥ −1.5 滿分" />
      <PartRow name="軀幹穩定" w="20%" desc="傾斜變化 ≤ 5° 滿分，≥ 20° 0 分 *" />
      <div
        style={{
          marginTop: 34,
          padding: '18px 24px',
          borderRadius: 12,
          background: tealSoft,
          color: tealDeep,
          fontSize: 30,
          fontWeight: 700,
        }}
      >
        總分 ＝ 活動度比例 × 四項加權平均
      </div>
    </Card>
    <Card style={{ position: 'absolute', left: 980, top: 262, width: 820, height: 660, padding: '38px 44px' }}>
      <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 40, fontWeight: 700, marginBottom: 10 }}>分數會反映動作做得好不好</div>
      <QRow name="標準：單程 1.5 秒、做滿" score="100" stars="★★★" />
      <QRow name="單程 0.4 秒，用甩的" score="76" stars="★★☆" />
      <QRow name="只彎到 112°，剛好算一下" score="78" stars="★★☆" />
      <QRow name="中途停一次" score="85" stars="★★☆" />
      <QRow name="又快又淺" score="61" stars="★☆☆" />
      <QRow hi name="改版前：以上一律" score="100" stars="★★★" />
    </Card>
  </Frame>
);

const VsRow = ({ label, old, now, head = false }: { label: string; old: string; now: string; head?: boolean }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      height: head ? 60 : 84,
      borderBottom: head ? '2px solid var(--osd-text)' : `1px solid ${line}`,
      fontSize: head ? 24 : 30,
      color: head ? muted : 'var(--osd-text)',
      fontWeight: head ? 600 : 400,
    }}
  >
    <span style={{ width: 860 }}>{label}</span>
    <span style={{ width: 400, textAlign: 'center', color: head ? muted : amber, fontWeight: head ? 600 : 700 }}>{old}</span>
    <span style={{ width: 420, textAlign: 'center', color: head ? muted : tealDeep, fontWeight: head ? 600 : 700 }}>{now}</span>
  </div>
);

const MotionEval: Page = () => (
  <Frame>
    <Head eyebrow="03 從角度到計次" title="驗證：合成資料上的新舊版對照" />
    <div style={{ position: 'absolute', left: PAD, right: PAD, top: 255 }}>
      <VsRow head label="情境" old="改版前" now="改版後" />
      <VsRow label="計次完全數對（300 場隨機訓練）" old="43 場（14.3%）" now="297 場（99.0%）" />
      <VsRow label="每場平均數錯" old="5.25 下" now="0.01 下" />
      <VsRow label="站著不動、每秒約一次突波（60 秒）" old="誤算 29 下" now="0 下" />
      <VsRow label="停在中間地帶、雜訊 σ 6°（60 秒）" old="誤算 13 下" now="0 下" />
      <VsRow label="未達幅度的嘗試（實際 586 次）" old="沒有紀錄" now="記到 587 次" />
      <VsRow label="甩的、淺的、中途停頓的動作" old="一律 100 分" now="61–91 分" />
    </div>
  </Frame>
);

/* ================= 04 三端照護循環 ================= */

const Sec04: Page = () => <SectionPage n="04" title="三端照護與資料設計" q="骨架算出來的數字，誰在用、存在哪？" />;

const Feature = ({ x, title, body }: { x: number; title: string; body: string }) => (
  <Card style={{ position: 'absolute', left: x, top: 818, width: 820, height: 152, padding: '22px 34px' }}>
    <div style={{ fontSize: 32, fontWeight: 700 }}>{title}</div>
    <div style={{ fontSize: 28, color: muted, marginTop: 8, lineHeight: 1.5 }}>{body}</div>
  </Card>
);

const PatientSide: Page = () => (
  <Frame>
    <Head eyebrow="04 三端照護與資料設計" title="病患端：把復健變成每天想打開的事" />
    <div style={{ position: 'absolute', left: PAD, top: 250 }}>
      <Shot src={islandMap} w={860} h={500} alt="病患端 3D 島嶼關卡首頁" />
      <p style={{ margin: '14px 0 0', fontSize: 28, color: muted }}>島嶼關卡：每天的復健動作就是關卡，做完解鎖下一關</p>
    </div>
    <div style={{ position: 'absolute', left: 1020, top: 250 }}>
      <Shot src={resultShot} w={780} h={500} alt="橋式運動完成結算畫面，100 分 20 次" position="center" />
      <p style={{ margin: '14px 0 0', fontSize: 28, color: muted }}>結算：分數、星等、次數、時間，接著回報疼痛 0–10</p>
    </div>
    <Feature x={PAD} title="語音教練（國語／台語）" body="雅婷 TTS：報數、組間休息、疲勞提醒；同一句合成後快取在裝置上。" />
    <Feature x={980} title="小伴：第二個邊緣端 AI" body="先檢索衛教與自己的處方再回答並附出處；聊天用 WebGPU 跑 Qwen2.5（第 05 段）。" />
  </Frame>
);

const SideBlock = ({ x, w, src, alt, title, l1, l2 }: { x: number; w: number; src: string; alt: string; title: string; l1: string; l2: string }) => (
  <div style={{ position: 'absolute', left: x, top: 250, width: w }}>
    <Shot src={src} w={w} h={440} alt={alt} />
    <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 34, fontWeight: 700, marginTop: 28 }}>{title}</div>
    <ul style={{ listStyleType: 'disc', margin: '10px 0 0', paddingLeft: 30, fontSize: 30, lineHeight: 1.6 }}>
      <li>{l1}</li>
      <li>{l2}</li>
    </ul>
  </div>
);

const FamilyDoctor: Page = () => (
  <Frame>
    <Head eyebrow="04 三端照護與資料設計" title="家屬端與醫師端" />
    <SideBlock
      x={PAD}
      w={757}
      src={familyAnalytics}
      alt="家屬端復健數據分析：完成率、30 天趨勢、疼痛與部位雷達圖"
      title="家屬：看得懂，也幫得上"
      l1="本週完成率、30 天趨勢、疼痛指數、部位雷達圖"
      l2="傳打氣訊息，直接出現在病患首頁"
    />
    <SideBlock
      x={909}
      w={891}
      src={doctorPrescribe}
      alt="醫師端以人體模型選部位、開立復健處方"
      title="醫師：用人體模型開處方"
      l1="點選部位、從動作庫挑動作，設定頻率、組數與角度"
      l2="疼痛偏高、多日未練、完成率偏低時自動通知"
    />
  </Frame>
);

const PermRow = ({ item, doc, pat, fam, head = false }: { item: string; doc: string; pat: string; fam: string; head?: boolean }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      height: head ? 62 : 104,
      borderBottom: head ? '2px solid var(--osd-text)' : `1px solid ${line}`,
      fontSize: head ? 26 : 26,
      lineHeight: 1.4,
    }}
  >
    <span style={{ width: 270, fontWeight: 700, color: head ? muted : 'var(--osd-text)', paddingRight: 16 }}>{item}</span>
    <span style={{ width: 256, paddingRight: 16, color: head ? sky : 'var(--osd-text)', fontWeight: head ? 700 : 400 }}>{doc}</span>
    <span style={{ width: 292, paddingRight: 16, color: head ? '#0F766E' : 'var(--osd-text)', fontWeight: head ? 700 : 400 }}>{pat}</span>
    <span style={{ width: 220, color: head ? rose : 'var(--osd-text)', fontWeight: head ? 700 : 400 }}>{fam}</span>
  </div>
);

const InfoCard = ({ y, title, body }: { y: number; title: string; body: string }) => (
  <Card style={{ position: 'absolute', left: 1220, top: y, width: 580, height: 214, padding: '26px 34px' }}>
    <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700 }}>{title}</div>
    <p style={{ margin: '12px 0 0', fontSize: 30, lineHeight: 1.55 }}>{body}</p>
  </Card>
);

const SyncAuth: Page = () => (
  <Frame>
    <Head eyebrow="04 三端照護與資料設計" title="資料同步與權限" />
    <div style={{ position: 'absolute', left: PAD, top: 262, width: 1040 }}>
      <PermRow head item="資料項目" doc="醫師" pat="病患" fam="家屬" />
      <PermRow item="可讀取的資料" doc="自己診所的全部病患" pat="只有自己" fam="只有綁定的病患" />
      <PermRow item="處方、用藥、回診" doc="可修改" pat="不可（僅語音偏好）" fam="不可" />
      <PermRow item="訓練紀錄、服藥勾選" doc="可新增" pat="可新增" fam="不可" />
      <PermRow item="產生邀請碼" doc="病患碼、家屬碼" pat="自己的家屬碼" fam="不可" />
      <p style={{ margin: '28px 0 0', fontSize: 30, color: muted, lineHeight: 1.5 }}>
        限制寫在 Firestore Security Rules 裡，不是只靠前端把按鈕藏起來。
      </p>
    </div>
    <InfoCard y={262} title="邀請碼綁定" body="6 碼、7 天有效、只能用一次；家屬也可以掃 QR Code。" />
    <InfoCard y={500} title="離線補傳" body="先寫本機佇列，恢復連線自動補傳；重送沿用同一個文件 ID，不會重複。" />
    <InfoCard y={738} title="自動化測試" body="資料層 7 項＋安全規則 9 項（Firestore 模擬器），全部通過。" />
  </Frame>
);

/* ---------- 連線與標籤（流程圖、ER 圖共用） ---------- */

type Pt = [number, number];

const Canvas = ({ children }: { children: ReactNode }) => (
  <svg style={{ position: 'absolute', left: 0, top: 0, pointerEvents: 'none' }} width={1920} height={1080}>
    {children}
  </svg>
);

/** 折線＋箭頭（箭頭方向取最後一段） */
const Wire = ({ pts, color = muted, dashed = false }: { pts: Pt[]; color?: string; dashed?: boolean }) => {
  const [x1, y1] = pts[pts.length - 2];
  const [x2, y2] = pts[pts.length - 1];
  const deg = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  return (
    <g>
      <polyline
        points={pts.map((p) => p.join(',')).join(' ')}
        fill="none"
        stroke={color}
        strokeWidth={3}
        strokeLinejoin="round"
        strokeDasharray={dashed ? '9 7' : undefined}
      />
      <polygon points="-14,-8 0,0 -14,8" fill={color} transform={`translate(${x2} ${y2}) rotate(${deg})`} />
    </g>
  );
};

const Tag = ({ x, y, color, children }: { x: number; y: number; color: string; children: ReactNode }) => (
  <span
    style={{
      position: 'absolute',
      left: x,
      top: y,
      transform: 'translate(-50%, -50%)',
      background: card,
      border: `2px solid ${color}`,
      color,
      borderRadius: 999,
      padding: '2px 14px',
      fontSize: 22,
      fontWeight: 700,
      lineHeight: 1.5,
      whiteSpace: 'nowrap',
    }}
  >
    {children}
  </span>
);

/* ---------- 使用者流程：三條泳道 ---------- */

const LANES = [
  { label: '醫師', color: sky, soft: skySoft },
  { label: '病患', color: teal, soft: tealSoft },
  { label: '家屬', color: rose, soft: roseSoft },
];
const LANE_TOP = 262;
const LANE_H = 196;
const LANE_GAP = 14;
const COL0 = 300;
const COL_STEP = 252;
const BOX_W = 226;
const BOX_H = 150;
const laneTop = (l: number) => LANE_TOP + l * (LANE_H + LANE_GAP);
const laneMid = (l: number) => laneTop(l) + LANE_H / 2;
/** 第 l 條與第 l+1 條泳道之間的縫 */
const seam = (l: number) => laneTop(l + 1) - LANE_GAP / 2;
const colX = (c: number) => COL0 + c * COL_STEP;
const outX = (c: number) => colX(c) + BOX_W;
/** 同一條泳道往右一格 */
const next = (l: number, c: number): Pt[] => [
  [outX(c), laneMid(l)],
  [colX(c + 1), laneMid(l)],
];
/** 換泳道：從 (l1, c1) 右側折到 (l2, c2) 左側 */
const hop = (l1: number, c1: number, l2: number, c2: number): Pt[] => {
  const xm = outX(c1) + (colX(c2) - outX(c1)) / 2;
  return [
    [outX(c1), laneMid(l1)],
    [xm, laneMid(l1)],
    [xm, laneMid(l2)],
    [colX(c2), laneMid(l2)],
  ];
};
/** 同一欄上下相鄰的兩格 */
const rise = (from: number, to: number, c: number): Pt[] => {
  const x = colX(c) + BOX_W / 2;
  const down = to > from;
  return [
    [x, laneMid(from) + (down ? BOX_H / 2 : -BOX_H / 2)],
    [x, laneMid(to) + (down ? -BOX_H / 2 : BOX_H / 2)],
  ];
};

const Lanes = () => (
  <>
    {LANES.map((lane, i) => (
      <div
        key={lane.label}
        style={{ position: 'absolute', left: PAD, top: laneTop(i), width: 1680, height: LANE_H, background: lane.soft, borderRadius: 16 }}
      >
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            width: 150,
            height: LANE_H,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'var(--osd-font-display)',
            fontSize: 44,
            fontWeight: 700,
            color: lane.color,
            borderRight: `2px solid ${lane.color}33`,
          }}
        >
          {lane.label}
        </div>
      </div>
    ))}
  </>
);

const LaneBox = ({ lane, col, n, title, sub }: { lane: number; col: number; n: string; title: string; sub: string }) => (
  <div
    style={{
      position: 'absolute',
      left: colX(col),
      top: laneMid(lane) - BOX_H / 2,
      width: BOX_W,
      height: BOX_H,
      boxSizing: 'border-box',
      background: card,
      border: `3px solid ${LANES[lane].color}`,
      borderRadius: 14,
      padding: '0 12px',
      boxShadow: `0 4px 12px ${shadow}`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
    }}
  >
    <span style={{ position: 'absolute', left: -18, top: -18 }}>
      <NumDot n={n} size={36} bg={LANES[lane].color} />
    </span>
    <div style={{ fontSize: 30, fontWeight: 700, lineHeight: 1.35, whiteSpace: 'pre-line' }}>{title}</div>
  </div>
);

const FlowNote = ({ children }: { children: ReactNode }) => (
  <p style={{ position: 'absolute', left: PAD, right: PAD, top: 902, margin: 0, fontSize: 30, fontWeight: 700, lineHeight: 1.5 }}>
    {children}
  </p>
);

const FlowBind: Page = () => (
  <Frame>
    <Head eyebrow="04 三端照護與資料設計" title="使用者流程②：從邀請碼到綁定" />
    <Lanes />
    <LaneBox lane={0} col={0} n="1" title="註冊醫師帳號" sub={"自動建立診所\n與 5 位示範病患"} />
    <LaneBox lane={0} col={1} n="2" title={"選病患、\n開處方"} sub={"動作、組數\n與角度門檻"} />
    <LaneBox lane={0} col={2} n="3" title={"產生病患\n邀請碼"} sub={"6 碼・7 天有效\n限用一次"} />
    <LaneBox lane={1} col={3} n="4" title={"用邀請碼\n註冊"} sub={"規則驗證通過\n才寫入綁定"} />
    <LaneBox lane={1} col={4} n="5" title="邀請家人" sub={"產生家屬碼\n與 QR Code"} />
    <LaneBox lane={2} col={5} n="6" title="掃 QR 註冊" sub={"綁定這位病患\n之後可再綁其他人"} />
    <Canvas>
      <Wire pts={next(0, 0)} />
      <Wire pts={next(0, 1)} />
      <Wire pts={hop(0, 2, 1, 3)} />
      <Wire pts={next(1, 3)} />
      <Wire pts={hop(1, 4, 2, 5)} />
    </Canvas>
    <Tag x={outX(2) + 13} y={seam(0)} color={sky}>
      病患邀請碼
    </Tag>
    <Tag x={outX(4) + 13} y={seam(1)} color={teal}>
      家屬碼／QR
    </Tag>
  </Frame>
);

const FlowDaily: Page = () => (
  <Frame>
    <Head eyebrow="04 三端照護與資料設計" title="使用者流程①：一天的照護循環" />
    <Lanes />
    <LaneBox lane={0} col={0} n="1" title="開立處方" sub={"動作、組數\n與角度門檻"} />
    <LaneBox lane={1} col={1} n="2" title="選今天的關卡" sub={"看示範\n舉手 1.5 秒開始"} />
    <LaneBox lane={1} col={2} n="3" title="鏡頭計次" sub={"判定到位／幅度不足\n國台語報數"} />
    <LaneBox lane={1} col={3} n="4" title={"結算、\n回報疼痛"} sub={"分數、星等\n疼痛 0–10"} />
    <LaneBox lane={0} col={4} n="5" title="收到自動通知" sub={"疼痛 ≥7、多日未練\n服藥 <70%"} />
    <LaneBox lane={2} col={4} n="5" title="看進度與趨勢" sub={"完成率、疼痛\n部位雷達圖"} />
    <LaneBox lane={0} col={5} n="6" title="調整處方" sub={"放寬或收緊\n角度門檻"} />
    <LaneBox lane={2} col={5} n="6" title={"傳打氣、\n傳照片"} sub={"出現在病患首頁\n與時光迴廊"} />
    <LaneBox lane={1} col={5} n="7" title={"隔天\n打開 App"} sub={"新處方、打氣\n解鎖回憶照片"} />
    <Canvas>
      <Wire pts={hop(0, 0, 1, 1)} />
      <Wire pts={next(1, 1)} />
      <Wire pts={next(1, 2)} />
      <Wire pts={hop(1, 3, 0, 4)} />
      <Wire pts={hop(1, 3, 2, 4)} />
      <Wire pts={next(0, 4)} />
      <Wire pts={next(2, 4)} />
      <Wire pts={rise(0, 1, 5)} />
      <Wire pts={rise(2, 1, 5)} />
    </Canvas>
    <Tag x={outX(0) + 13} y={seam(0)} color={sky}>
      處方同步
    </Tag>
    <Tag x={outX(3) + 13} y={seam(0)} color={teal}>
      上傳結果
    </Tag>
    <FlowNote>雲端只收次數、分數、疼痛與服藥紀錄；影像和骨架座標不離開 iPad。</FlowNote>
  </Frame>
);

/* ---------- 資料庫 ER 圖 ---------- */

type Field = { k: string; v: string; key?: 'PK' | 'FK' | 'PK·FK' };

const ENT_HEAD = 48;
const ENT_ROW = 40;

const KeyBadge = ({ kind }: { kind: NonNullable<Field['key']> }) => (
  <span
    style={{
      display: 'inline-block',
      minWidth: 50,
      padding: '1px 6px',
      borderRadius: 6,
      textAlign: 'center',
      fontFamily: mono,
      fontSize: 15,
      fontWeight: 700,
      color: kind === 'FK' ? sky : amber,
      background: kind === 'FK' ? skySoft : amberSoft,
      boxSizing: 'border-box',
    }}
  >
    {kind}
  </span>
);

const Entity = ({ x, y, w, path, color, fields }: { x: number; y: number; w: number; path: string; color: string; fields: Field[] }) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      width: w,
      boxSizing: 'border-box',
      background: card,
      border: `2px solid ${color}`,
      borderRadius: 14,
      overflow: 'hidden',
      boxShadow: '0 6px 18px rgba(60, 48, 30, 0.07)',
    }}
  >
    <div
      style={{
        height: ENT_HEAD,
        display: 'flex',
        alignItems: 'center',
        padding: '0 16px',
        background: color,
        color: '#fff',
        fontFamily: mono,
        fontSize: 23,
        fontWeight: 700,
        whiteSpace: 'nowrap',
      }}
    >
      {path}
    </div>
    {fields.map((f) => (
      <div
        key={f.k}
        style={{ height: ENT_ROW, display: 'flex', alignItems: 'center', gap: 10, padding: '0 16px', borderTop: `1px solid ${line}`, fontSize: 22 }}
      >
        <span style={{ width: 62, flexShrink: 0 }}>{f.key && <KeyBadge kind={f.key} />}</span>
        <span style={{ fontFamily: mono, fontWeight: 600, whiteSpace: 'nowrap' }}>{f.k}</span>
        <span style={{ marginLeft: 'auto', color: muted, whiteSpace: 'nowrap' }}>{f.v}</span>
      </div>
    ))}
  </div>
);

/** 關係線：兩端標基數，中間可加一個小字說明 */
const Rel = ({ pts, a, b, verb }: { pts: Pt[]; a: [number, number, string]; b: [number, number, string]; verb?: [number, number, string, 'start' | 'middle'] }) => (
  <g>
    <polyline points={pts.map((p) => p.join(',')).join(' ')} fill="none" stroke="#3E4B49" strokeWidth={2.5} strokeLinejoin="round" />
    {[a, b].map(([x, y, t], i) => (
      <text key={i} x={x} y={y} textAnchor="middle" fontFamily={mono} fontSize={22} fontWeight={700} fill="#22302F">
        {t}
      </text>
    ))}
    {verb && (
      <text x={verb[0]} y={verb[1]} textAnchor={verb[3]} fontSize={19} fill={muted}>
        {verb[2]}
      </text>
    )}
  </g>
);

const ErAccount: Page = () => (
  <Frame>
    <Head eyebrow="04 三端照護與資料設計" title="資料庫設計①：帳號、診所與綁定" />
    <Entity
      x={120}
      y={262}
      w={460}
      path="users/{uid}"
      color={codeBg}
      fields={[
        { k: 'uid', v: '登入帳號', key: 'PK' },
        { k: 'role', v: 'doctor／patient／family' },
        { k: 'displayName', v: '顯示名稱' },
        { k: 'links[]', v: '綁定的診所＋病患' },
      ]}
    />
    <Entity
      x={700}
      y={262}
      w={500}
      path="invites/{code}"
      color={amberFill}
      fields={[
        { k: 'code', v: '6 碼英數', key: 'PK' },
        { k: 'clinicId', v: '哪間診所', key: 'FK' },
        { k: 'patientId', v: '哪位病患', key: 'FK' },
        { k: 'role', v: 'patient／family' },
        { k: 'createdBy', v: '誰產生', key: 'FK' },
        { k: 'expiresAt', v: '7 天後失效' },
        { k: 'usedBy', v: 'null＝還沒用', key: 'FK' },
      ]}
    />
    <Entity
      x={1320}
      y={262}
      w={480}
      path="patients/{patientId}"
      color={teal}
      fields={[
        { k: 'patientId', v: '病患', key: 'PK' },
        { k: 'name・diagnosis', v: '姓名、診斷' },
        { k: 'assignedExerciseIds', v: '處方動作' },
        { k: 'speechLang', v: 'zh／nan' },
      ]}
    />
    <Entity
      x={700}
      y={680}
      w={500}
      path="members/{uid}"
      color={rose}
      fields={[
        { k: 'uid', v: '＝ users.uid', key: 'PK·FK' },
        { k: 'role', v: 'patient／family' },
        { k: 'patientIds[]', v: '能看的病患', key: 'FK' },
        { k: 'code', v: '用哪組碼加入', key: 'FK' },
      ]}
    />
    <Entity
      x={1320}
      y={680}
      w={480}
      path="clinics/{clinicId}"
      color={sky}
      fields={[
        { k: 'clinicId', v: '＝ 醫師的 uid', key: 'PK' },
        { k: '子集合', v: 'patients、members…' },
      ]}
    />
    <Card style={{ position: 'absolute', left: 120, top: 620, width: 460, height: 340, padding: '24px 28px', background: codeBg, border: 'none' }}>
      <div style={{ fontSize: 24, fontWeight: 700, color: tealMid }}>安全規則怎麼用這張表</div>
      <pre style={{ margin: '12px 0 0', fontFamily: mono, fontSize: 22, lineHeight: 1.5, color: codeText }}>
        {`// 讀病患資料前先問：
function linkedTo(c, p) {
  return isMember(c) &&
    member(c).patientIds
      .hasAny([p]);
}`}
      </pre>
    </Card>
    <Canvas>
      <Rel pts={[[580, 330], [700, 330]]} a={[594, 318, '1']} b={[686, 318, 'N']} verb={[640, 356, '產生', 'middle']} />
      <Rel pts={[[1200, 330], [1320, 330]]} a={[1214, 318, 'N']} b={[1306, 318, '1']} verb={[1260, 356, '指定', 'middle']} />
      <Rel pts={[[950, 594], [950, 680]]} a={[966, 620, '1']} b={[966, 670, '1']} verb={[984, 646, '兌換後寫入', 'start']} />
      <Rel
        pts={[[1200, 720], [1260, 720], [1260, 430], [1320, 430]]}
        a={[1214, 708, 'N']}
        b={[1306, 418, 'N']}
        verb={[1272, 580, 'patientIds[]', 'start']}
      />
      <Rel pts={[[1200, 790], [1320, 790]]} a={[1214, 778, 'N']} b={[1306, 778, '1']} verb={[1260, 816, '屬於', 'middle']} />
      <Rel pts={[[1560, 680], [1560, 474]]} a={[1576, 668, '1']} b={[1576, 498, 'N']} verb={[1590, 590, '底下', 'start']} />
      <Rel
        pts={[[580, 440], [640, 440], [640, 800], [700, 800]]}
        a={[594, 428, '1']}
        b={[686, 788, 'N']}
        verb={[652, 636, '每間診所一筆', 'start']}
      />
    </Canvas>
  </Frame>
);

const OTHER_KINDS: [string, string][] = [
  ['appointments', '回診時間、科別'],
  ['messages', '三方對話、已讀'],
  ['encouragements', '家人打氣'],
  ['notifications', '自動通知'],
  ['corridorEvents', '時光迴廊事件'],
  ['photos', '回憶照片 ≤ 250 KB'],
  ['reminderSettings', '醫師提醒（1:1）'],
  ['companionChats', '小伴對話（1:1）'],
  ['companionMemory', '小伴記憶（1:1）'],
];

const ErCare: Page = () => (
  <Frame>
    <Head eyebrow="04 三端照護與資料設計" title="資料庫設計②：病患資料都掛在 patientId 上" />
    <Entity
      x={120}
      y={262}
      w={480}
      path="plans/{patientId}__{exerciseId}"
      color={sky}
      fields={[
        { k: 'patientId', v: '病患', key: 'FK' },
        { k: 'sets・repsPerSet', v: '組數、次數' },
        { k: 'flexedAngle', v: '彎曲門檻' },
        { k: 'extendedAngle', v: '伸直門檻' },
        { k: 'tolerance', v: '容許誤差' },
      ]}
    />
    <Entity
      x={120}
      y={560}
      w={480}
      path="sessions/{sessionId}"
      color={teal}
      fields={[
        { k: 'patientId', v: '病患', key: 'FK' },
        { k: 'exerciseId', v: '哪個動作', key: 'FK' },
        { k: 'validReps・invalidReps', v: '有效／幅度不足' },
        { k: 'quality・stars', v: '品質、星等' },
        { k: 'painLevel', v: '疼痛 0–10' },
        { k: 'metrics', v: '各分項分數' },
      ]}
    />
    <Entity
      x={700}
      y={262}
      w={520}
      path="patients/{patientId}"
      color={teal}
      fields={[
        { k: 'patientId', v: '病患', key: 'PK' },
        { k: 'name・diagnosis', v: '姓名、診斷' },
        { k: 'assignedExerciseIds', v: '處方動作' },
        { k: 'prescriptionFrequency', v: '頻率' },
      ]}
    />
    <Entity
      x={1320}
      y={262}
      w={480}
      path="medications/{medId}"
      color={amberFill}
      fields={[
        { k: 'patientId', v: '病患', key: 'FK' },
        { k: 'name・dose', v: '藥名、劑量' },
        { k: 'slots[]', v: '早／午／晚／睡前' },
        { k: 'sideEffects[]', v: '副作用' },
      ]}
    />
    <Entity
      x={1320}
      y={560}
      w={480}
      path="medLogs/{date|medId|slot}"
      color={amberFill}
      fields={[
        { k: 'patientId', v: '病患', key: 'FK' },
        { k: 'medId', v: '哪顆藥', key: 'FK' },
        { k: 'takenAt', v: 'null＝取消勾選' },
      ]}
    />
    <Card style={{ position: 'absolute', left: 1320, top: 760, width: 480, height: 100, padding: '16px 24px', borderLeft: `8px solid ${amberFill}` }}>
      <div style={{ fontSize: 24, lineHeight: 1.5 }}>文件 ID 由內容組成：同一格重送只會覆寫，不會多出一筆。</div>
    </Card>
    <Card style={{ position: 'absolute', left: 700, top: 560, width: 520, height: 300, padding: '16px 24px' }}>
      <div style={{ fontSize: 28, fontWeight: 700 }}>其他 9 種，同樣帶 patientId</div>
      <div style={{ marginTop: 6 }}>
        {OTHER_KINDS.map(([k, v]) => (
          <div key={k} style={{ display: 'flex', height: 26, alignItems: 'center', fontSize: 19 }}>
            <span style={{ width: 230, fontFamily: mono, fontWeight: 600 }}>{k}</span>
            <span style={{ color: muted }}>{v}</span>
          </div>
        ))}
      </div>
    </Card>
    <Canvas>
      <Rel pts={[[700, 330], [600, 330]]} a={[686, 318, '1']} b={[614, 318, 'N']} />
      <Rel pts={[[700, 430], [650, 430], [650, 700], [600, 700]]} a={[686, 418, '1']} b={[614, 688, 'N']} />
      <Rel pts={[[1220, 330], [1320, 330]]} a={[1234, 318, '1']} b={[1306, 318, 'N']} />
      <Rel pts={[[1560, 474], [1560, 560]]} a={[1576, 498, '1']} b={[1576, 552, 'N']} />
      <Rel pts={[[960, 474], [960, 560]]} a={[976, 498, '1']} b={[976, 552, 'N']} />
    </Canvas>
  </Frame>
);

/* ================= 05 小伴：有邊界的 AI ================= */

const Sec05: Page = () => <SectionPage n="05" title="小伴：有邊界的 AI" q="會回答，也要知道什麼不能答" />;

const RouteNode = ({ x, y, w, h, title, sub }: { x: number; y: number; w: number; h: number; title: string; sub?: string }) => (
  <Card style={{ position: 'absolute', left: x, top: y, width: w, height: h, padding: '16px 22px' }}>
    <div style={{ fontSize: 31, fontWeight: 700, lineHeight: 1.3 }}>{title}</div>
  </Card>
);

const ROUTE_X = 760;
const ROUTE_H = 120;

const RouteRow = ({ y, color, badge, title, sub, tag }: { y: number; color: string; badge: string; title: string; sub: string; tag: string }) => (
  <div
    style={{
      position: 'absolute',
      left: ROUTE_X,
      top: y,
      width: 1040,
      height: ROUTE_H,
      display: 'flex',
      alignItems: 'center',
      boxSizing: 'border-box',
      background: card,
      border: `1px solid ${line}`,
      borderRadius: 16,
      overflow: 'hidden',
      boxShadow: '0 6px 18px rgba(60, 48, 30, 0.06)',
    }}
  >
    <div
      style={{
        width: 112,
        alignSelf: 'stretch',
        background: color,
        color: '#fff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'var(--osd-font-display)',
        fontSize: 34,
        fontWeight: 700,
      }}
    >
      {badge}
    </div>
    <div style={{ flex: 1, padding: '0 24px', minWidth: 0 }}>
      <div style={{ fontSize: 32, fontWeight: 700 }}>{title}</div>
    </div>
    <div style={{ paddingRight: 24 }}>
      <Pill color={color} bg="#fff">
        {tag}
      </Pill>
    </div>
  </div>
);

/** ③ 仲裁節點右側分出去的線 */
const fan = (y: number): Pt[] => [
  [620, 675],
  [690, 675],
  [690, y + ROUTE_H / 2],
  [ROUTE_X, y + ROUTE_H / 2],
];

const CompanionRoute: Page = () => (
  <Frame>
    <Head eyebrow="05 小伴：有邊界的 AI" title="回答路由：先擋、再查、最後才生成" />
    <Card style={{ position: 'absolute', left: 120, top: 282, width: 120, height: 80, padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: tealSoft, border: 'none' }}>
      <span style={{ fontSize: 30, fontWeight: 700, color: teal }}>提問</span>
    </Card>
    <RouteNode x={290} y={257} w={330} h={130} title="① 問的是別人的資料？" sub="姓名、病歷號、「別人的用藥」" />
    <RouteNode x={290} y={440} w={330} h={130} title="② 檢索這位病患的索引" sub="BM25 ＋ 向量，RRF 融合" />
    <RouteNode x={290} y={605} w={330} h={140} title="③ 依序仲裁" sub="緊急？意圖？知識有把握？都不是才交給模型" />
    <Canvas>
      <Wire pts={[[240, 322], [290, 322]]} />
      <Wire pts={[[455, 387], [455, 440]]} />
      <Wire pts={[[455, 570], [455, 605]]} />
    </Canvas>
    <Tag x={492} y={413} color={teal}>
      否
    </Tag>
    <Steps>
      <Step>
        <Canvas>
          <Wire pts={[[620, 322], [ROUTE_X, 322]]} color={rose} />
        </Canvas>
        <Tag x={690} y={296} color={rose}>
          是
        </Tag>
        <RouteRow y={262} color={rose} badge="拒絕" title="問到其他病患的進度、用藥、病歷" sub="只回「小伴只能看你自己的資料」；不檢索，原文也不送進模型" tag="權限邊界" />
      </Step>
      <Step>
        <Canvas>
          <Wire pts={fan(410)} />
          <Wire pts={fan(544)} />
          <Wire pts={fan(678)} />
        </Canvas>
        <RouteRow y={410} color={amber} badge="安全" title="胸悶、呼吸困難、昏倒、119" sub="固定的安全提醒：停止訓練、聯絡家人或就醫" tag="規則" />
        <RouteRow y={544} color={sky} badge="規則" title="今天練什麼、我連續幾天、下次回診" sub="排第一的是「意圖」→ 規則引擎讀 App 即時資料回答" tag="規則引擎" />
        <RouteRow y={678} color={teal} badge="引用" title="冰敷還是熱敷、這顆藥怎麼吃" sub="排第一的是知識文件且過門檻 → 原文引用，附上出處" tag="RAG" />
      </Step>
      <Step>
        <Canvas>
          <Wire pts={fan(812)} color={codeBg} />
        </Canvas>
        <RouteRow y={812} color={codeBg} badge="生成" title="其他開放問題、閒聊" sub="本機 Qwen2.5（WebGPU）生成，相關文件當參考，輸出再檢查" tag="LLM" />
      </Step>
    </Steps>
  </Frame>
);

const RagStep = ({ y, n, title, body }: { y: number; n: string; title: string; body: ReactNode }) => (
  <Card style={{ position: 'absolute', left: 120, top: y, width: 860, height: 156, padding: '20px 30px', display: 'flex', gap: 24, alignItems: 'center' }}>
    <NumDot n={n} size={48} />
    <div>
      <div style={{ fontSize: 36, fontWeight: 700 }}>{title}</div>
    </div>
  </Card>
);

const EvalRow = ({ label, dev, held, strong = false, head = false }: { label: string; dev: string; held: string; strong?: boolean; head?: boolean }) => (
  <div style={{ display: 'flex', alignItems: 'center', height: head ? 56 : 70, borderBottom: head ? '2px solid var(--osd-text)' : `1px solid ${line}` }}>
    <span style={{ width: 260, fontSize: head ? 22 : 26, color: head ? muted : 'var(--osd-text)', fontWeight: head ? 700 : 500 }}>{label}</span>
    {[dev, held].map((v, i) => (
      <span
        key={i}
        style={{
          width: 250,
          textAlign: 'center',
          fontSize: head ? 22 : strong ? 44 : 28,
          fontWeight: 700,
          color: head ? muted : strong ? teal : 'var(--osd-text)',
          fontFamily: head ? undefined : 'var(--osd-font-display)',
        }}
      >
        {v}
      </span>
    ))}
  </div>
);

const CompanionRag: Page = () => (
  <Frame>
    <Head eyebrow="05 小伴：有邊界的 AI" title="規則引擎走 RAG：有把握才回答" />
    <RagStep y={262} n="1" title="語料：每位病患一份索引" body="衛教 26 條（12 條依診斷過濾）、App 說明 5 條、自己的用藥與處方動作、13 種意圖例句" />
    <RagStep y={430} n="2" title="斷詞：不靠詞典" body="中文取單字＋相鄰二字，單字權重 0.35；去掉虛詞和「怎麼辦」這類問句殼；同義詞擴展權重減半" />
    <RagStep
      y={598}
      n="3"
      title="兩路檢索，RRF 融合"
      body={
        <>
          BM25F（標題 ×3、關鍵詞 ×2）＋ e5-small 向量（384 維）
          <br />
          <span style={{ fontFamily: mathFont, fontSize: 28, color: 'var(--osd-text)' }}>
            score(d) = Σ 1 ⁄ (60 + rank<sub>r</sub>(d))
          </span>
        </>
      }
    />
    <RagStep y={766} n="4" title="作答門檻：寧可不答" body="命中 ≥ 2 個二字詞且涵蓋率 ≥ 0.5；或向量相似度 ≥ 0.86 且領先第二名 ≥ 0.025" />
    <div style={{ position: 'absolute', left: 1040, top: 262, width: 760 }}>
      <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 36, fontWeight: 700, marginBottom: 14 }}>評測：寧可不答，也不答錯</div>
      <EvalRow head label="" dev="開發集" held="保留集（沒拿來調）" />
      <EvalRow label="正例／反例" dev="69 ／ 39" held="34 ／ 28" />
      <EvalRow label="Recall@1" dev="95.7%" held="70.6%" />
      <EvalRow label="直接回答" dev="43 題全對" held="11 題全對" />
      <EvalRow label="答錯" dev="0" held="0" strong />
      <EvalRow label="反例被搶答" dev="0 ／ 39" held="0 ／ 28" strong />
    </div>
  </Frame>
);

const BoundItem = ({ chip, color, children }: { chip: string; color: string; children: ReactNode }) => (
  <div style={{ display: 'flex', gap: 20, alignItems: 'flex-start', padding: '18px 0', borderTop: `1px solid ${line}` }}>
    <span
      style={{
        flexShrink: 0,
        width: 104,
        textAlign: 'center',
        padding: '4px 0',
        borderRadius: 999,
        background: color,
        color: '#fff',
        fontSize: 24,
        fontWeight: 700,
      }}
    >
      {chip}
    </span>
    <span style={{ fontSize: 29, lineHeight: 1.5 }}>{children}</span>
  </div>
);

const BoundColumn = ({ x, color, title, q, children }: { x: number; color: string; title: string; q: string; children: ReactNode }) => (
  <Card style={{ position: 'absolute', left: x, top: 262, width: 820, height: 620, padding: '28px 34px 0', borderTop: `10px solid ${color}` }}>
    <div style={{ display: 'flex', alignItems: 'baseline', gap: 18, marginBottom: 10 }}>
      <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 40, fontWeight: 700, color }}>{title}</span>
      <span style={{ fontSize: 28, color: muted }}>{q}</span>
    </div>
    {children}
  </Card>
);

const CompanionBounds: Page = () => (
  <Frame>
    <Head eyebrow="05 小伴：有邊界的 AI" title="直接生成也有邊界：知識與權限" />
    <BoundColumn x={120} color={teal} title="知識邊界" q="管它說什麼">
      <BoundItem chip="引用" color={teal}>
        命中就原文引用、不讓模型改寫，並附出處，例如「衛教知識庫・冰敷還是熱敷」
      </BoundItem>
      <BoundItem chip="過濾" color={teal}>
        衛教條目標註適用診斷，不符合的不進這位病患的索引
      </BoundItem>
      <BoundItem chip="提示詞" color={teal}>
        生成時只給 App 即時資料與檢索到的參考，不加入裡面沒有的醫療建議、不診斷不開藥
      </BoundItem>
      <BoundItem chip="緊急" color={teal}>
        胸悶、呼吸困難不走知識庫也不走生成，只給固定的安全提醒
      </BoundItem>
    </BoundColumn>
    <BoundColumn x={980} color={rose} title="權限邊界" q="管它看誰的資料">
      <BoundItem chip="資料層" color={rose}>
        Firestore 規則：小伴對話與記憶，病患只能寫自己的，家屬不能寫
      </BoundItem>
      <BoundItem chip="索引層" color={rose}>
        每位病患一份索引，別人的用藥、處方根本不在裡面
      </BoundItem>
      <BoundItem chip="輸入層" color={rose}>
        問到其他病患就拒絕：不檢索、不送模型；對話歷史與記憶也先濾掉
      </BoundItem>
      <BoundItem chip="輸出層" color={rose}>
        回覆若出現其他病患的姓名或病歷號，整段換成拒絕，也不寫進記憶
      </BoundItem>
    </BoundColumn>
  </Frame>
);

/* ================= 06 市場與結論 ================= */

const Sec06: Page = () => <SectionPage n="06" title="市場與結論" q="放進市場裡比，我們站在哪？" />;

const ThetaHat = () => (
  <span style={{ position: 'relative', display: 'inline-block', fontStyle: 'italic', fontFamily: mathFont }}>
    θ
    <span style={{ position: 'absolute', left: 0, right: 0, top: '-0.42em', textAlign: 'center', fontStyle: 'normal', fontSize: '0.8em' }}>
      ˆ
    </span>
  </span>
);

const SetupItem = ({ n, k, v }: { n: string; k: string; v: string }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 24, height: 84, borderBottom: `1px solid ${line}` }}>
    <NumDot n={n} size={44} />
    <span style={{ width: 150, fontSize: 30, color: muted }}>{k}</span>
    <span style={{ fontSize: 30 }}>{v}</span>
  </div>
);

const Accuracy: Page = () => (
  <Frame>
    <Head eyebrow="03 從角度到計次" title="準確度：與醫療級量角器對照" />
    <div style={{ position: 'absolute', left: PAD, top: 262, width: 900 }}>
      <SetupItem n="1" k="受測者" v="5 位，身高 155–180 cm、體型不同" />
      <SetupItem n="2" k="動作" v="深蹲、T 字伸展、擴胸" />
      <SetupItem n="3" k="真值" v="醫療級量角器量測的靜止關節角度" />
      <SetupItem n="4" k="環境" v="室內、光源充足" />
      <Card style={{ marginTop: 40, padding: '28px 40px' }}>
        <div style={{ fontFamily: mathFont, fontSize: 54, marginTop: 10 }}>
          MAE = <sup style={{ fontSize: 30 }}>1</sup>⁄<sub style={{ fontSize: 30 }}>n</sub> Σ | <ThetaHat />
          <sub>
            <i>i</i>
          </sub>{' '}
          − <i>θ</i>
          <sub>
            <i>i</i>
          </sub>{' '}
          |
        </div>
        <div style={{ fontSize: 28, color: muted, marginTop: 8 }}>
          <ThetaHat />
          <sub>i</sub> 系統計算角度 · θ<sub>i</sub> 量角器角度 · n 樣本數
        </div>
      </Card>
    </div>
    <div style={{ position: 'absolute', left: 1120, right: PAD, top: 300 }}>
      <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 200, fontWeight: 700, color: 'var(--osd-accent)', lineHeight: 1 }}>
        &lt; 3%
      </div>
      <div style={{ fontSize: 34, fontWeight: 700, marginTop: 24 }}>三個動作的 MAE 都在 3% 以內</div>
      <p style={{ margin: '24px 0 0', fontSize: 28, color: amber, lineHeight: 1.6 }}>改用 3D 之前的 2D 實測；<br />樣本 5 人 × 3 動作，尚未做臨床驗證。</p>
    </div>
  </Frame>
);

const Metric = ({ value, unit, label, note, warm = false }: { value: string; unit?: string; label: string; note: string; warm?: boolean }) => (
  <Card style={{ width: 540, height: 290, padding: '0 44px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
    <div style={{ fontFamily: 'var(--osd-font-display)', fontWeight: 700, color: warm ? amber : 'var(--osd-accent)', lineHeight: 1.1 }}>
      <span style={{ fontSize: 84 }}>{value}</span>
      {unit && <span style={{ fontSize: 40, marginLeft: 10 }}>{unit}</span>}
    </div>
    <div style={{ fontSize: 36, fontWeight: 700, marginTop: 18 }}>{label}</div>
  </Card>
);

const Latency: Page = () => (
  <Frame>
    <Head eyebrow="02 邊緣端骨架感知" title="即時性：中階手機也跑得動" />
    <div style={{ position: 'absolute', left: PAD, top: 250, display: 'flex', alignItems: 'center', gap: 16, fontSize: 28, color: muted }}>
      <Pill>測試裝置</Pill>
      Snapdragon 695 中階手機、4GB RAM（書面報告表 4.1）
    </div>
    <div
      style={{
        position: 'absolute',
        left: PAD,
        top: 316,
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 540px)',
        gap: 30,
      }}
    >
      <Metric value="18–25" unit="ms" label="單幀骨架推論" note="TensorFlow.js，裝置端" />
      <Metric value="30+" unit="FPS" label="畫面幀率" note="骨架渲染與介面維持流暢" />
      <Metric value="< 0.5" unit="s" label="做錯 → 語音提示" note="雲端分析通常超過 1 秒" warm />
      <Metric value="15–25" unit="%" label="CPU 平均使用率" note="4GB RAM 下不過熱、不閃退" />
      <Metric value="≈ 10" unit="%" label="30 分鐘訓練耗電" note="一般家用裝置可以長期用" />
      <Metric value="37–38" unit="FPS" label="iPad 實機" note="實機截圖左上角的即時讀數" warm />
    </div>
  </Frame>
);

const BigFact = ({ y, x, value, label, note, color = 'var(--osd-accent)' }: { x: number; y: number; value: string; label: string; note: string; color?: string }) => (
  <Card style={{ position: 'absolute', left: x, top: y, width: 820, height: 262, padding: '0 44px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
    <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 76, fontWeight: 700, color, lineHeight: 1.1 }}>{value}</div>
    <div style={{ fontSize: 36, fontWeight: 700, marginTop: 14 }}>{label}</div>
  </Card>
);

const ColTitle = ({ x, children }: { x: number; children: ReactNode }) => (
  <div style={{ position: 'absolute', left: x, top: 262, fontSize: 32, fontWeight: 700, color: amber, letterSpacing: '0.06em' }}>{children}</div>
);

const MarketDemand: Page = () => (
  <Frame>
    <Head eyebrow="06 市場與結論" title="市場調查：需求已經被驗證" />
    <ColTitle x={120}>國外：鏡頭式數位復健已經是生意</ColTitle>
    <ColTitle x={980}>台灣：需要的人多，治療師少</ColTitle>
    <BigFact
      x={120}
      y={318}
      value="US$5.88 億"
      label="Hinge Health 2025 年營收，年增 51%"
      note="會員約 78 萬人，2025 年 5 月上市；TrueMotion 用手機鏡頭做 3D 動作分析，不用感測器。"
    />
    <BigFact
      x={120}
      y={600}
      value="US$2.85 億"
      label="Sword Health 併購 Kaia Health（2026/1）"
      note="Kaia 用前鏡頭即時評估姿勢；Sword 原本以穿戴感測器為主。"
    />
    <BigFact x={980} y={318} value="55.8 萬人" label="符合長照資格者（2024）" note="衛福部統計；2025 年台灣已進入超高齡社會。" color={amber} />
    <BigFact
      x={980}
      y={600}
      value="9,138 位"
      label="全國執業物理治療師（2025）"
      note="衛福部統計；這是醫院、診所、長照各種場域加起來的總數。"
      color={amber}
    />
    <p
      style={{
        position: 'absolute',
        left: PAD,
        right: PAD,
        top: 888,
        margin: 0,
        fontFamily: 'var(--osd-font-display)',
        fontSize: 32,
        fontWeight: 700,
        lineHeight: 1.5,
      }}
    >
      國外證明了「鏡頭＋治療師遠端追蹤」走得通；台灣缺的是聽得懂台語、接得上院所的居家版本。
    </p>
  </Frame>
);

/* ---------- 競品比較 ---------- */

type Mark = 'yes' | 'part' | 'no' | 'na';
const MARK: Record<Mark, [string, string]> = {
  yes: ['●', teal],
  part: ['◐', amber],
  no: ['○', amber],
  na: ['未公開', '#8A918F'],
};

const PRODUCTS = ['Hinge Health', 'Sword Health', 'Exer Health', 'Youdon 優動', 'JoiiSports', '本系統'];
const P_LABEL = 300;
const P_COL = 230;

const MatrixRow = ({ label, cells, h = 92 }: { label: string; cells: (Mark | string)[]; h?: number }) => (
  <div style={{ display: 'flex', alignItems: 'center', height: h, borderBottom: `1px solid ${line}` }}>
    <span style={{ width: P_LABEL, fontSize: 31, fontWeight: 700, lineHeight: 1.35, paddingRight: 16, boxSizing: 'border-box' }}>{label}</span>
    {cells.map((c, i) => {
      const mark = MARK[c as Mark];
      return (
        <span
          key={i}
          style={{
            width: P_COL,
            textAlign: 'center',
            fontSize: mark ? (c === 'na' ? 22 : 34) : 21,
            fontWeight: mark ? 700 : 500,
            color: mark ? mark[1] : 'var(--osd-text)',
            lineHeight: 1.4,
            padding: '0 10px',
            boxSizing: 'border-box',
          }}
        >
          {mark ? mark[0] : c}
        </span>
      );
    })}
  </div>
);

const Figure = ({ src, alt, w, h }: { src: string; alt: string; w: number; h: number }) => (
  <div
    style={{
      position: 'absolute',
      left: PAD,
      top: 252,
      width: w,
      height: h,
      background: '#FAFAF6',
      border: `1px solid ${line}`,
      borderRadius: 'var(--osd-radius)',
      boxShadow: '0 6px 18px rgba(60, 48, 30, 0.06)',
      overflow: 'hidden',
    }}
  >
    <img src={src} alt={alt} style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }} />
  </div>
);

const SidePoint = ({ k, text }: { k: string; text: string }) => (
  <div style={{ marginBottom: 34 }}>
    <div style={{ fontSize: 30, fontWeight: 700, color: 'var(--osd-accent)' }}>{k}</div>
    <div style={{ fontSize: 28, lineHeight: 1.55, marginTop: 6 }}>{text}</div>
  </div>
);

const SystemArch: Page = () => (
  <Frame>
    <Head eyebrow="02 邊緣端骨架感知" title="系統架構：三端照護 × 裝置端推論" />
    <Figure src={systemArch} alt="系統架構圖：身分驗證、三端、病患裝置端推論、Cloud Firestore、小伴 AI" w={1280} h={721} />
    <div style={{ position: 'absolute', left: 1450, top: 262, width: 350 }}>
      <SidePoint k="一個入口" text="Firebase 驗證身分，依角色分流到病患、家屬、醫師三端。" />
      <SidePoint k="推論在裝置" text="BlazePose 為主、MoveNet 備援，角度與計次都在病患裝置上算。" />
      <SidePoint k="只同步結果" text="Firestore 只存處方與訓練結果，原始影像不離開裝置。" />
    </div>
  </Frame>
);

const TrainingFlow: Page = () => (
  <Frame>
    <Head eyebrow="04 三端照護與資料設計" title="訓練流程：從醫師處方到結果同步" />
    <Figure src={trainingFlow} alt="訓練流程圖：設定處方、查看示範、舉手啟動、逐幀偵測、判定動作、結算與同步" w={1160} h={719} />
    <div style={{ position: 'absolute', left: 1330, top: 262, width: 470 }}>
      <SidePoint k="啟動" text="站好後舉手約 1.5 秒自動開始，不必走回去按螢幕。" />
      <SidePoint k="逐幀迴圈" text="看不到關節就提示調整站位、維持計次狀態，不拿錯的角度計次。" />
      <SidePoint k="判定" text="先達彎曲門檻、再達伸直門檻才算有效 +1；門檻依醫師處方而異。" />
      <SidePoint k="結算與同步" text="記錄有效／無效次數、品質與疼痛，同步給家屬與醫師。" />
    </div>
  </Frame>
);

const UC = ({ cx, cy, text, rx = 140, dashed = false }: { cx: number; cy: number; text: string; rx?: number; dashed?: boolean }) => (
  <g>
    <ellipse cx={cx} cy={cy} rx={rx} ry={36} fill={card} stroke={dashed ? amberFill : tealDeep} strokeWidth={2.5} strokeDasharray={dashed ? '8 6' : undefined} />
    <text x={cx} y={cy + 8} textAnchor="middle" fontSize={23} fill="#22302F">
      {text}
    </text>
  </g>
);

const Actor = ({ x, y, name, color }: { x: number; y: number; name: string; color: string }) => (
  <g stroke={color} strokeWidth={4} fill="none" strokeLinecap="round">
    <circle cx={x} cy={y - 62} r={20} />
    <line x1={x} y1={y - 42} x2={x} y2={y + 14} />
    <line x1={x - 32} y1={y - 22} x2={x + 32} y2={y - 22} />
    <line x1={x} y1={y + 14} x2={x - 26} y2={y + 56} />
    <line x1={x} y1={y + 14} x2={x + 26} y2={y + 56} />
    <text x={x} y={y + 96} textAnchor="middle" fontSize={28} fontWeight={700} fill={color} stroke="none">
      {name}
    </text>
  </g>
);

const Assoc = ({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) => (
  <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={muted} strokeWidth={2} />
);

const Inc = ({ x1, y1, x2, y2, lx, ly }: { x1: number; y1: number; x2: number; y2: number; lx: number; ly: number }) => (
  <g>
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={amberFill} strokeWidth={2} strokeDasharray="8 6" markerEnd="url(#uc-arrow)" />
    <text x={lx} y={ly} textAnchor="middle" fontSize={18} fill={amber} fontFamily={mono}>
      «include»
    </text>
  </g>
);

const UseCase: Page = () => (
  <Frame>
    <Head eyebrow="04 三端照護與資料設計" title="Use Case" />
    <svg style={{ position: 'absolute', left: 0, top: 240 }} width={1920} height={740} viewBox="0 240 1920 740">
      <defs>
        <marker id="uc-arrow" viewBox="0 0 10 10" refX={9} refY={5} markerWidth={9} markerHeight={9} orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill={amberFill} />
        </marker>
      </defs>
      <rect x={410} y={258} width={1130} height={710} rx={18} fill="#FFFDF8" fillOpacity={0.55} stroke={tealMid} strokeWidth={3} />
      <text x={438} y={296} fontSize={24} fontWeight={700} fill={tealDeep}>
        倍伴練系統
      </text>
      <Actor x={230} y={540} name="病患" color="#0F766E" />
      <Actor x={230} y={835} name="家屬" color={rose} />
      <Actor x={1730} y={550} name="醫師／治療師" color={sky} />
      <Assoc x1={272} y1={460} x2={460} y2={350} />
      <Assoc x1={272} y1={470} x2={460} y2={430} />
      <Assoc x1={272} y1={480} x2={460} y2={510} />
      <Assoc x1={272} y1={490} x2={460} y2={590} />
      <Assoc x1={272} y1={600} x2={850} y2={685} />
      <Assoc x1={272} y1={606} x2={850} y2={780} />
      <Assoc x1={272} y1={840} x2={460} y2={850} />
      <Assoc x1={272} y1={850} x2={460} y2={928} />
      <Assoc x1={272} y1={820} x2={850} y2={695} />
      <Assoc x1={272} y1={830} x2={850} y2={790} />
      <Assoc x1={1688} y1={500} x2={1500} y2={350} />
      <Assoc x1={1688} y1={510} x2={1500} y2={430} />
      <Assoc x1={1688} y1={520} x2={1500} y2={510} />
      <Assoc x1={1688} y1={530} x2={1500} y2={590} />
      <Assoc x1={1688} y1={606} x2={1150} y2={685} />
      <Assoc x1={1688} y1={612} x2={1150} y2={780} />
      <Inc x1={740} y1={350} x2={850} y2={350} lx={795} ly={336} />
      <Inc x1={733} y1={366} x2={856} y2={422} lx={830} ly={382} />
      <Inc x1={720} y1={374} x2={870} y2={488} lx={775} ly={480} />
      <UC cx={600} cy={350} text="群島冒險闖關" />
      <UC cx={600} cy={430} text="小伴助手" />
      <UC cx={600} cy={510} text="用藥提醒與打卡" />
      <UC cx={600} cy={590} text="復健成果與里程碑" />
      <UC cx={600} cy={850} text="監看復健動態" />
      <UC cx={600} cy={928} text="發送鼓勵與時光迴廊" />
      <UC cx={1000} cy={350} text="骨架偵測與計次" rx={150} dashed />
      <UC cx={1000} cy={430} text="語音報數與提醒" rx={150} dashed />
      <UC cx={1000} cy={510} text="結算與疼痛回報" rx={150} dashed />
      <UC cx={1000} cy={685} text="帳號登入與綁定" rx={150} />
      <UC cx={1000} cy={780} text="即時通訊與通知" rx={150} />
      <UC cx={1360} cy={350} text="人體模型與復健處方" />
      <UC cx={1360} cy={430} text="設定角度門檻" />
      <UC cx={1360} cy={510} text="復健數據分析" />
      <UC cx={1360} cy={590} text="排程回診預約" />
    </svg>
  </Frame>
);

const DemoStep = ({ n, title, body }: { n: string; title: string; body: string }) => (
  <div style={{ display: 'flex', gap: 28, alignItems: 'flex-start', marginBottom: 30 }}>
    <NumDot n={n} size={56} />
    <div>
      <div style={{ fontSize: 42, fontWeight: 700 }}>{title}</div>
    </div>
  </div>
);

const Demo: Page = () => (
  <Frame>
    <Head eyebrow="04 三端照護與資料設計" title="現場示範：iPad 實機 Demo" />
    <div style={{ position: 'absolute', left: PAD, top: 270, width: 1100 }}>
      <DemoStep n="1" title="病患端選關" body="打開島嶼地圖，選今天的復健動作，看示範說明" />
      <DemoStep n="2" title="舉手開始" body="站到鏡頭前，舉手約 1.5 秒自動開始，不用走回去按螢幕" />
      <DemoStep n="3" title="一次標準、一次半套" body="標準動作語音報數 +1；只彎一半就站起來，提醒「幅度不足」" />
      <DemoStep n="4" title="結算與回饋" body="看分數與星等、回報疼痛，再到家屬端與醫師端看同步的結果" />
    </div>
    <div style={{ position: 'absolute', right: PAD, top: 290, width: 420, height: 560, borderRadius: 'var(--osd-radius)', background: tealSoft, border: `2px solid ${tealMid}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20 }}>
      <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 96, fontWeight: 700, color: 'var(--osd-accent)', letterSpacing: '0.08em' }}>DEMO</div>
      <div style={{ fontSize: 32, color: tealDeep }}>切換到 iPad 畫面</div>
    </div>
  </Frame>
);


const CMP_PRODUCTS = ['CareYou', 'Kemtai', 'Kaia Health', 'Hinge Health', 'Physitrack', 'Motuslink', '工研院上肢復健', 'MotionArc'];
const CMP_FEATURES: [string, string][] = [
  ['攝影機即時骨架辨識', '11110101'],
  ['不需穿戴裝置', '11111101'],
  ['即時語音回饋', '10100110'],
  ['本土語音引導', '10000000'],
  ['AI 對話陪伴', '10010000'],
  ['醫療人員管理', '11001110'],
];
const PL = 300;
const PW = 172;
const PRH = 84;

const Competitors: Page = () => (
  <Frame>
    <Head eyebrow="06 市場與結論" title="競品比較" />
    <div style={{ position: 'absolute', left: PAD + PL, top: 244, width: PW, height: 60 + PRH * CMP_FEATURES.length + 8, background: tealSoft, borderRadius: 12 }} />
    <div style={{ position: 'absolute', left: PAD, top: 250, width: PL + PW * CMP_PRODUCTS.length }}>
      <div style={{ display: 'flex', alignItems: 'flex-end', height: 54, borderBottom: '2px solid var(--osd-text)' }}>
        <span style={{ width: PL, fontSize: 24, fontWeight: 600, color: muted, paddingBottom: 8 }}>功能</span>
        {CMP_PRODUCTS.map((name, i) => (
          <span key={name} style={{ width: PW, textAlign: 'center', fontSize: 22, fontWeight: 700, color: i === 0 ? 'var(--osd-accent)' : muted, paddingBottom: 8, lineHeight: 1.2 }}>
            {name}
          </span>
        ))}
      </div>
      {CMP_FEATURES.map(([label, marks]) => (
        <div key={label} style={{ display: 'flex', alignItems: 'center', height: PRH, borderBottom: `1px solid ${line}` }}>
          <span style={{ width: PL, fontSize: 32, fontWeight: 600 }}>{label}</span>
          {marks.split('').map((m, i) => (
            <span key={i} style={{ width: PW, textAlign: 'center', fontSize: 36, fontWeight: 700, color: m === '1' ? 'var(--osd-accent)' : amber }}>
              {m === '1' ? '✔' : '✘'}
            </span>
          ))}
        </div>
      ))}
    </div>
    <div style={{ position: 'absolute', left: PAD, right: PAD, top: 836, padding: '18px 28px', background: tealSoft, borderLeft: '8px solid var(--osd-accent)', borderRadius: 8, fontSize: 32, fontWeight: 700 }}>
      一台 iPad、不用穿戴裝置，用台語語音陪長輩在家復健，醫師同步掌握進度。
    </div>
  </Frame>
);

const EdgeCard = ({ x, y, n, title, body }: { x: number; y: number; n: string; title: string; body: string }) => (
  <Card style={{ position: 'absolute', left: x, top: y, width: 820, height: 290, padding: '30px 40px' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
      <NumDot n={n} size={52} />
      <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 38, fontWeight: 700 }}>{title}</span>
    </div>
    <p style={{ margin: '20px 0 0', fontSize: 31, lineHeight: 1.6, whiteSpace: 'pre-line' }}>{body}</p>
  </Card>
);

const Advantages: Page = () => (
  <Frame>
    <Head eyebrow="06 市場與結論" title="本專題的優勢與切入點" />
    <EdgeCard
      x={120}
      y={262}
      n="1"
      title="兩個 AI 都在裝置上"
      body={"骨架模型和小伴都在 iPad 上跑，只上傳次數、分數與疼痛。\nExer、JoiiSports 也不傳影像，但沒有問答助手。"}
    />
    <EdgeCard
      x={980}
      y={262}
      n="2"
      title="長輩聽得懂：國語＋台語"
      body={"報數、休息與疲勞提醒、小伴的回覆都有台語；\n比較的另外五個產品都沒有。"}
    />
    <EdgeCard
      x={120}
      y={576}
      n="3"
      title="處方就是參數，三端接成循環"
      body={"醫師設的角度門檻直接驅動計次；\n家屬看趨勢、傳打氣；異常時系統主動通知醫師。"}
    />
    <EdgeCard
      x={980}
      y={576}
      n="4"
      title="AI 有出處，也有邊界"
      body={"衛教原文引用並附出處，評測 0 答錯；\n問到別人的資料，直接拒絕。"}
    />
    <p
      style={{
        position: 'absolute',
        left: PAD,
        right: PAD,
        top: 900,
        margin: 0,
        fontFamily: 'var(--osd-font-display)',
        fontSize: 32,
        fontWeight: 700,
        color: amber,
      }}
    >
      切入點：當醫院復健科與物理治療所的居家延伸——治療師開處方，病患在家練，家屬一起看。
    </p>
  </Frame>
);

const RefGroup = ({ x, y, w, title, items }: { x: number; y: number; w: number; title: string; items: string[] }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: w }}>
    <div style={{ fontSize: 28, fontWeight: 700, color: 'var(--osd-accent)', marginBottom: 12 }}>{title}</div>
    {items.map((t) => (
      <div key={t} style={{ fontSize: 23, lineHeight: 1.45, padding: '7px 0', borderBottom: `1px solid ${line}` }}>{t}</div>
    ))}
  </div>
);

const CMP_LINKS: [string, string, string][] = [
  ['Kemtai', 'kemtai.com/product', 'https://kemtai.com/product/'],
  ['Kaia Health', 'kaiahealth.com/motion-coach', 'https://kaiahealth.com/motion-coach/'],
  ['Hinge Health', 'hingehealth.com', 'https://www.hingehealth.com/'],
  ['Physitrack', 'physitrack.com', 'https://www.physitrack.com/'],
  ['Motuslink', 'motuslink.com', 'https://motuslink.com/'],
  ['工研院上肢復健', 'itri.org.tw（數位上肢復健系統）', 'https://www.itri.org.tw/English/ListStyle.aspx?DisplayStyle=01_content&MGID=1345640076155323206&MmmID=1345425663404437446&SiteID=1'],
  ['MotionArc', 'motionarc.ai/product', 'https://motionarc.ai/product/'],
];

const References: Page = () => (
  <Frame>
    <Head eyebrow="參考資料" title="參考資料來源" />
    <RefGroup
      x={PAD}
      y={240}
      w={800}
      title="背景與市場"
      items={[
        '國家發展委員會（2024）。中華民國人口推估',
        'Levin et al. (2015)：代償動作與復健成效',
        '衛生福利部統計：長照需求人數、執業物理治療師人數（遠見雜誌引述）',
        'Hinge Health 2025 年第四季財報',
        'Sword Health 新聞稿（2026/1/28）：併購 Kaia Health',
      ]}
    />
    <div style={{ position: 'absolute', left: PAD, top: 580, width: 800 }}>
      <div style={{ fontSize: 28, fontWeight: 700, color: 'var(--osd-accent)', marginBottom: 8 }}>競品比較（各家官網）</div>
      {CMP_LINKS.map(([name, label, href]) => (
        <div key={name} style={{ display: 'flex', fontSize: 23, lineHeight: 1.45, padding: '5px 0', borderBottom: `1px solid ${line}` }}>
          <span style={{ width: 250, flexShrink: 0 }}>{name}</span>
          <a href={href} target="_blank" rel="noreferrer" style={{ color: 'var(--osd-text)', textDecoration: 'none' }}>{label}</a>
        </div>
      ))}
    </div>
    <RefGroup
      x={1000}
      y={240}
      w={800}
      title="技術與方法"
      items={[
        'Bazarevsky et al. (2020). BlazePose: On-device Real-time Body Pose Tracking. arXiv:2006.10204',
        'Google (2021). MoveNet. TensorFlow Hub',
        'Casiez, Roussel & Vogel (2012). 1€ Filter. CHI 2012',
        'Balasubramanian et al. (2015). On the analysis of movement smoothness. J NeuroEng Rehabil',
        'Stenum, Rossi & Roemmich (2021). Two-dimensional video-based analysis of human gait using pose estimation. PLOS Comput Biol',
        'Robertson & Zaragoza (2009). The Probabilistic Relevance Framework: BM25 and Beyond',
        'Cormack, Clarke & Büttcher (2009). Reciprocal Rank Fusion. SIGIR 2009',
        'Wang et al. (2022). Text Embeddings by Weakly-Supervised Contrastive Pre-training (E5). arXiv:2212.03533',
      ]}
    />
  </Frame>
);

const Thanks: Page = () => (
  <HeroShell>
    <div style={{ position: 'absolute', left: 140, top: 260 }}>
      <h1 style={{ margin: 0, fontFamily: 'var(--osd-font-display)', fontSize: 150, fontWeight: 700, letterSpacing: '0.06em' }}>謝謝聆聽</h1>
      <div style={{ fontSize: 56, color: amber, fontWeight: 700, letterSpacing: '0.2em', marginTop: 24 }}>Q &amp; A</div>
      <div style={{ marginTop: 90 }}>
        <TeamBlock />
      </div>
    </div>
  </HeroShell>
);

/* ================= 附錄：備用頁（放在謝謝聆聽之後，被問到細節時再翻） ================= */

const Cm = ({ children }: { children: ReactNode }) => <span style={{ color: '#8FB8AC' }}>{children}</span>;

const Kw = ({ children }: { children: ReactNode }) => <span style={{ color: '#F0B46A' }}>{children}</span>;

const Ln = ({ children }: { children?: ReactNode }) => <div style={{ whiteSpace: 'pre', minHeight: '1em' }}>{children}</div>;

const SideNote = ({ n, title, body }: { n: string; title: string; body: string }) => (
  <div style={{ display: 'flex', gap: 20, marginBottom: 40 }}>
    <NumDot n={n} size={44} bg={amberFill} />
    <div>
      <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 34, fontWeight: 700, lineHeight: 1.3 }}>{title}</div>
      <p style={{ margin: '10px 0 0', fontSize: 26, lineHeight: 1.55, color: muted }}>{body}</p>
    </div>
  </div>
);

const FlowCard = ({
  x,
  y,
  w,
  h,
  title,
  body,
  tone = 'plain',
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  body: string;
  tone?: 'plain' | 'ask' | 'good' | 'warn';
}) => {
  const border = tone === 'ask' ? amberFill : tone === 'good' ? 'var(--osd-accent)' : tone === 'warn' ? amberFill : line;
  const bg = tone === 'good' ? tealSoft : tone === 'warn' ? amberSoft : card;
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        height: h,
        boxSizing: 'border-box',
        background: bg,
        border: `3px solid ${border}`,
        borderRadius: 'var(--osd-radius)',
        padding: '26px 30px',
      }}
    >
      <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 34, fontWeight: 700, lineHeight: 1.3 }}>{title}</div>
      <p style={{ margin: '12px 0 0', fontSize: 26, lineHeight: 1.5, color: muted }}>{body}</p>
    </div>
  );
};

const Formula = ({ children }: { children: ReactNode }) => (
  <div style={{ fontFamily: mono, fontSize: 25, lineHeight: 1.7, color: 'var(--osd-text)' }}>{children}</div>
);

const StageCard = ({ x, n, title, children }: { x: number; n: string; title: string; children: ReactNode }) => (
  <Card style={{ position: 'absolute', left: x, top: 255, width: 520, height: 390, padding: '30px 34px' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 18 }}>
      <NumDot n={n} size={44} />
      <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 34, fontWeight: 700 }}>{title}</span>
    </div>
    {children}
  </Card>
);

const InferenceLoop: Page = () => (
  <Frame>
    <Head eyebrow="02 邊緣端骨架感知" title="推論迴圈：寧可丟幀，也不排隊" />
    <div
      style={{
        position: 'absolute',
        left: PAD,
        top: 250,
        width: 1060,
        height: 720,
        boxSizing: 'border-box',
        background: codeBg,
        borderRadius: 'var(--osd-radius)',
        padding: '22px 36px',
        color: codeText,
        fontFamily: mono,
        fontSize: 24,
        lineHeight: 1.55,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--osd-font-body)', fontSize: 20, color: tealMid, marginBottom: 12 }}>
        <span>● ● ●</span>
        <span>hooks/usePoseDetection.ts（節錄、簡化）</span>
      </div>
      <Ln>
        <Kw>const</Kw> loop = () =&gt; {'{'}
      </Ln>
      <Ln>
        {'  '}<Kw>if</Kw> (!running) <Kw>return</Kw>;
      </Ln>
      <Ln>{'  requestAnimationFrame(loop);'}</Ln>
      <Ln>
        {'  '}<Cm>// 上一幀還在推論：直接跳過這一幀</Cm>
      </Ln>
      <Ln>
        {'  '}<Kw>if</Kw> (busy || !detector) <Kw>return</Kw>;
      </Ln>
      <Ln>{'  busy = true;'}</Ln>
      <Ln>{'  detector'}</Ln>
      <Ln>{'    .estimatePoses(video, { flipHorizontal: false, maxPoses: 1 })'}</Ln>
      <Ln>{'    .then((poses) => {'}</Ln>
      <Ln>
        {'      onPose(poses[0]?.keypoints ?? []); '}<Cm>// 角度、計次、舉手</Cm>
      </Ln>
      <Ln>
        {'      errors = 0; frames++;              '}<Cm>// 每秒結算 FPS</Cm>
      </Ln>
      <Ln>{'    })'}</Ln>
      <Ln>{'    .catch(() => {'}</Ln>
      <Ln>
        {'      '}<Kw>if</Kw> (++errors &gt;= 30) showRetry(); <Cm>// 連續失敗才報錯</Cm>
      </Ln>
      <Ln>{'    })'}</Ln>
      <Ln>{'    .finally(() => { busy = false; });'}</Ln>
      <Ln>{'};'}</Ln>
    </div>
    <div style={{ position: 'absolute', left: 1240, right: PAD, top: 262 }}>
      <Steps>
        <Step>
          <SideNote n="1" title="丟幀，不排隊" body="推論比畫面慢時，請求不會越堆越多；使用者看到的骨架永遠是最新一幀。" />
        </Step>
        <Step>
          <SideNote n="2" title="只追一個人、模型端不鏡像" body="maxPoses: 1；flipHorizontal: false，鏡像交給畫面處理。" />
        </Step>
        <Step>
          <SideNote n="3" title="偶發失敗不中斷" body="單幀失敗直接略過，連續 30 次才進錯誤畫面，讓使用者重試。" />
        </Step>
      </Steps>
    </div>
  </Frame>
);

const HealthCheck: Page = () => (
  <Frame>
    <Head eyebrow="02 邊緣端骨架感知" title="健康檢查：分清楚「模型壞了」和「人走開了」" />
    <FlowCard x={120} y={270} w={480} h={180} title="BlazePose 持續推論" body="每幀計算可見點（score ≥ 0.25）" />
    <Steps>
      <Step>
        <ArrowH x={604} y={360} w={72} />
        <FlowCard x={680} y={270} w={480} h={180} tone="ask" title="可見點 < 5，連續 90 幀？" body="約 3 秒幾乎看不到人" />
      </Step>
      <Step>
        <ArrowH x={1164} y={360} w={72} />
        <FlowCard x={1240} y={270} w={560} h={180} title="臨時建立 MoveNet" body="拿同一幀再推論一次" />
      </Step>
      <Step>
        <svg style={{ position: 'absolute', left: 0, top: 0 }} width={1920} height={1080}>
          <path d="M1520 452 V530 H960 V592" fill="none" stroke="#0F766E" strokeWidth={4} />
          <path d="M1520 530 H1560 V592" fill="none" stroke={amberFill} strokeWidth={4} />
          <polygon points="950,588 960,606 970,588" fill="#0F766E" />
          <polygon points="1550,588 1560,606 1570,588" fill={amberFill} />
        </svg>
        <FlowCard
          x={680}
          y={610}
          w={560}
          h={250}
          tone="good"
          title="MoveNet 看到 ≥ 5 點"
          body="是 BlazePose 的問題：切換到 MoveNet、釋放 BlazePose、提示使用者。"
        />
        <FlowCard
          x={1280}
          y={610}
          w={520}
          h={250}
          tone="warn"
          title="MoveNet 也看不到"
          body="是人不在畫面：釋放 MoveNet，繼續用 BlazePose 等人回來。"
        />
      </Step>
      <Step>
        <div style={{ position: 'absolute', left: 120, top: 610, width: 500 }}>
          <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 34, fontWeight: 700, color: amber }}>
            為什麼不一看到沒點就切？
          </div>
          <p style={{ margin: '14px 0 0', fontSize: 28, lineHeight: 1.6 }}>
            畫面沒有點，可能是模型壞了，也可能只是使用者走去拿椅子。先問第二個模型，再決定。
          </p>
        </div>
      </Step>
    </Steps>
  </Frame>
);

const Coordinates: Page = () => (
  <Frame>
    <Head eyebrow="02 邊緣端骨架感知" title="座標對齊：鏡像只做一次" />
    <StageCard x={120} n="1" title="模型輸出">
      <svg width={452} height={170} style={{ display: 'block' }}>
        <rect x={60} y={8} width={270} height={152} rx={8} fill={tealSoft} stroke={tealMid} strokeWidth={3} />
        <circle cx={200} cy={70} r={11} fill={amberFill} />
        <text x={218} y={62} fontSize={22} fontFamily={mono} fill={amber}>
          (x, y)
        </text>
        <text x={68} y={150} fontSize={20} fontFamily={mono} fill={muted}>
          vw × vh
        </text>
      </svg>
      <p style={{ margin: '14px 0 0', fontSize: 26, lineHeight: 1.5 }}>原始影片座標，模型端不翻轉。</p>
    </StageCard>
    <ArrowH x={644} y={450} w={52} />
    <StageCard x={700} n="2" title="cover 縮放、置中">
      <Formula>
        s&nbsp; = max(cw/vw, ch/vh)
        <br />
        ox = (cw − vw·s) / 2
        <br />
        oy = (ch − vh·s) / 2
      </Formula>
      <p style={{ margin: '14px 0 0', fontSize: 24, lineHeight: 1.5, color: muted }}>影片用 object-fit: cover 填滿畫面，比例取大的那邊。</p>
    </StageCard>
    <ArrowH x={1224} y={450} w={52} />
    <StageCard x={1280} n="3" title="畫骨架時才鏡像">
      <Formula>
        x′ = cw − (ox + x·s)
        <br />
        y′ = oy + y·s
      </Formula>
      <p style={{ margin: '14px 0 0', fontSize: 24, lineHeight: 1.5, color: muted }}>
        影片本身用 CSS 鏡像；骨架在畫布上用 cw − x 鏡像，兩者各一次、剛好對齊。
      </p>
    </StageCard>
    <Card
      style={{
        position: 'absolute',
        left: 120,
        top: 690,
        width: 1060,
        height: 250,
        background: amberSoft,
        border: `2px solid ${amberFill}`,
        padding: '28px 40px',
      }}
    >
      <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 34, fontWeight: 700, color: amber }}>踩過的坑</div>
      <p style={{ margin: '12px 0 0', fontSize: 27, lineHeight: 1.55 }}>
        早期版本模型設 flipHorizontal: true，影片又用 CSS 鏡像，座標被翻了兩次，骨架左右錯開。後來規定：模型只吃原始影像，鏡像只在畫面做一次。
      </p>
    </Card>
    <Card style={{ position: 'absolute', left: 1220, top: 690, width: 580, height: 250, padding: '28px 36px' }}>
      <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 34, fontWeight: 700 }}>Retina 畫布</div>
      <p style={{ margin: '12px 0 0', fontSize: 27, lineHeight: 1.55 }}>
        canvas 尺寸乘上 devicePixelRatio，再用 setTransform 縮回 CSS 座標，線條才不會糊。
      </p>
    </Card>
  </Frame>
);

export const meta: SlideMeta = {
  title: '基於 TensorFlow 邊緣端點之即時骨架動態感知系統（精簡大字版）',
  createdAt: '2026-12-05T03:33:34Z',
};

export default [
  Cover,
  Agenda,
  Sec01,
  Background,
  Barriers,
  Compare,
  Approach,
  Sec02,
  SystemArch,
  Architecture,
  Models,
  Keypoints,
  Latency,
  Sec03,
  JointAngle,
  AngleSignal,
  HandRaise,
  RepSegment,
  Prescription,
  Quality,
  MotionEval,
  Accuracy,
  Sec04,
  FlowDaily,
  TrainingFlow,
  UseCase,
  FlowBind,
  Demo,
  ErAccount,
  ErCare,
  SyncAuth,
  Sec05,
  CompanionRoute,
  CompanionRag,
  CompanionBounds,
  Sec06,
  MarketDemand,
  Competitors,
  Advantages,
  References,
  Thanks,
  InferenceLoop,
  HealthCheck,
  Coordinates,
] satisfies Page[];

export const notes: (string | undefined)[] = [
  `各位老師、同學好，我們是林峰正老師指導的專題小組。
我們的題目是「基於 TensorFlow 邊緣端點之即時骨架動態感知系統」，做出來的 App 叫「倍伴練」。
一句話講完：讓病患在家用一台 iPad 做復健，鏡頭看得懂動作有沒有做到位，而且影像完全不離開這台 iPad。（約 25 秒）`,
  `今天分六段。先講我們想解決什麼問題。第二、三段是技術核心：模型怎麼在裝置上跑、跑得夠不夠快；骨架怎麼變成乾淨的角度訊號，再變成計次和品質分數，又怎麼驗證。
第四段看醫師、病患、家屬三端實際怎麼用，還有資料庫怎麼設計；第五段講 AI 助手「小伴」怎麼回答，又怎麼守住知識和權限的邊界；最後放到市場上比一比，收在我們的優勢。（約 30 秒）`,
  `第一段，先講問題：居家復健到底缺什麼、現有方案卡在哪裡，最後是我們的做法。`,
  `台灣 2025 年已經進入超高齡社會，國發會推估到 2070 年，高齡人口會占 46.5%；65 歲以上的肌少症盛行率也有 6.7% 到 10%。
這些人很多需要長期復健，但物理治療師不可能每天到家裡看。病患一個人在家做，最常見的問題是代償：膝蓋彎不下去，就用腰去湊，看起來有做，其實練錯地方。文獻指出代償會讓有效作功下降三到四成。
所以居家復健真正缺的，是一個在旁邊看、即時告訴你做對沒有的人。（約 45 秒）
補充（投影片上已拿掉，用說的）：資料來源是國發會人口推估（2024）、Levin et al. (2015)、專題書面報告第一、三章。`,
  `那為什麼不用現成的方案？我們整理出三個門檻。
第一是硬體。Kinect、VIVE Tracker 或穿戴式感測器都很準，但要買設備、要空間、要配戴校正，對一般家庭太重。
第二是隱私。很多復健 App 把影像丟到雲端分析，除了網路延遲，在自己家裡被拍、影像還要上傳，很多長輩直接就不想用了。
第三是語言。普查資料顯示 65 歲以上有 65.9% 日常主要講閩南語，但現有 App 的語音幾乎只有國語或英語。（約 45 秒）`,
  `把這幾種方案放在一起比。穿戴式和深度攝影機延遲低，但要額外硬體；雲端影像分析不用硬體，可是影像要離開裝置，延遲也看網路。
我們要的是右邊這一欄：不用額外硬體、影像不出裝置、回饋延遲低、建置成本低。能同時滿足的做法，就是在使用者自己的裝置上做推論，也就是邊緣運算。（約 35 秒）`,
  `所以我們的設計原則就是把三個門檻反過來。
一，只用一台 iPad，靠前鏡頭，不接任何感測器。二，影像不出裝置，骨架偵測、角度、計次都在 iPad 上做，雲端只收結果。三，長輩看得懂、聽得懂：大字、大按鈕、國台語語音。
範圍上，我們挑了膝屈伸、坐到站、半蹲、橋式、肩外展這類大關節動作，單一鏡頭在平面上就判斷得出來；系統定位是居家輔助和遠端追蹤，不取代醫師診斷。（約 45 秒）
補充（投影片上已拿掉，用說的）：這些都是單一鏡頭就判斷得出來的大關節動作；系統定位是居家復健輔助與遠端追蹤，不取代醫師診斷與物理治療師評估。`,
  `接下來進入技術核心。這一段要回答的問題是：影像不出裝置，要怎麼做到即時，而且穩？（約 10 秒）`,
  `先看整體架構。最上面是登入，Firebase 驗證帳號之後，依角色分到病患、家屬、醫師三端。
病患端的裝置負責所有運算：鏡頭影像進 BlazePose 取 33 個點，辨識異常時切換 MoveNet，再算關節角度、判定動作、計次和語音回饋。
右邊的 Cloud Firestore 只存處方、有效次數、動作品質和疼痛分數，依診所和病患範圍限制讀寫。原始鏡頭影像全程留在裝置上。
最下面是小伴 AI：已知的問題直接讀資料回覆，其他聊天才交給裝置端的語言模型。下一頁把病患裝置這一段拆開來看。（約 45 秒）`,
  `這是整個系統的資料架構。左邊是 iPad，右邊是 Firebase。
鏡頭影像進來之後，TensorFlow.js 在本機跑 BlazePose，每一幀輸出 33 個關鍵點，還有一組以髖部為原點、單位是公尺的 3D 座標。接著算出關節角度、把雜訊濾乾淨，再交給計次和品質評分，結果先放進本機佇列。
中間這條線是唯一往外走的資料，就是右邊這段 JSON：動作、星等、品質分數、有效次數和幅度不足的次數，還有各分項分數、時間、疼痛分數。沒有影像，也沒有關鍵點座標。
反方向，醫師改了處方，會從 Firestore 即時同步回病患的 iPad。（約 50 秒）`,
  `模型的部分，我們用 TensorFlow.js 的 pose-detection 套件，裡面包了兩個模型。
主模型是 BlazePose Full，33 個點，連手指、腳跟、腳尖都有，跑在 MediaPipe 的 WebAssembly runtime 上。除了畫面上的座標，它還輸出一組 3D 世界座標，以髖部中心為原點、單位是公尺，後面算角度就靠它。模型檔打包在 App 裡從本機載入，而且進到訓練畫面才載入，不拖慢其他頁面。
備援是 MoveNet SinglePose Lightning，只有 17 點、也沒有 3D 座標，但很輕，跑在 WebGL 上，不能用時再退到 CPU。
為什麼要兩個？我們在 iPad 實機上遇過 BlazePose 初始化成功、卻一直回傳空結果。所以連續 90 幀幾乎沒有點時，系統先請 MoveNet 看同一幀，它看得到人才切過去；切到 MoveNet 之後，角度自動改用 2D 算。（約 60 秒）
補充（投影片上已拿掉，用說的）：套件版本 @tensorflow/tfjs 4.22、pose-detection 2.1，前鏡頭、理想解析度 1280×720。`,
  `這是 BlazePose 的 33 個點。0 到 10 是臉，11 到 22 是肩膀、手肘、手腕和手指，23 到 32 是骨盆、膝蓋、腳踝和腳掌。
復健計算其實只用到其中幾組。像膝蓋角度，就是左邊 23、25、27，也就是髖、膝、踝三個點；髖關節用肩、髖、膝；肩關節用髖、肩、肘。
畫面上那 33 個點都會畫出來給使用者看，但判斷動作只看該動作需要的那三個點；評軀幹穩定度時，另外看兩肩中點和兩髖中點連成的軀幹線。（約 40 秒）`,
  `這一段開頭問的是：影像不出裝置，做不做得到即時？直接看數字。
效能測試我們刻意不用 iPad，而是用一支 Snapdragon 695、4GB RAM 的中階手機，看入門裝置撐不撐得住。
單幀骨架推論 18 到 25 毫秒，畫面維持 30 FPS 以上。從做錯動作到語音提示，端對端延遲低於 0.5 秒；雲端分析通常要超過 1 秒。
CPU 平均 15% 到 25%，連續訓練 30 分鐘大約耗電 10%，不會過熱閃退。iPad 上更寬裕，等一下的實機截圖，左上角都是 37、38 FPS。（約 45 秒）`,
  `裝置上跑得夠快了，下一個問題是：33 個點，怎麼變成一次「有效」的動作？（約 10 秒）`,
  `關節角度用三個點算。A 是近端、B 是頂點、C 是遠端，例如膝蓋就是髖、膝、踝。以 B 為頂點取兩個向量 u 和 v，夾角就是關節角度。程式用 atan2，外積長度當 y、內積當 x，角度接近 0 或 180 度時比 arccos 穩。
這次改版最大的變化，是座標從畫面上的 2D 改成 BlazePose 的 3D 世界座標。看下面這張表：坐姿膝伸直是前後方向的動作，人如果正面對鏡頭，2D 畫面幾乎看不到小腿往前抬，誤差高達 43.5 度，根本數不到；斜 30 度也還有 11 度。換成 3D，三個視角的誤差都在 1.6 度以內。
要老實說，這張表是合成資料，3D 那一列假設深度誤差只有正負 1 公分；真機的深度到底多準還沒量，所以 App 留了一個開關，可以切回 2D。（約 65 秒）
補充（投影片上已拿掉，用說的）：u = A − B、v = C − B，用的是 BlazePose 世界座標，單位公尺。
補充（投影片上已拿掉，用說的）：不用 arccos，因為角度接近 0° 或 180° 時它對座標雜訊非常敏感。
補充（投影片上已拿掉，用說的）：這是合成資料，影像雜訊 2 px、深度雜訊 ±1 cm 都是假設值；真機的深度誤差還沒量過，App 保留切回 2D 的開關。`,
  `算出來的角度還不能直接用，家裡的鏡頭一定有雜訊和遮蔽。我們分四層處理。
第一，三個點裡只要有一個可見度低於 0.15，這一格就不算；低於 0.5 的標成「量得不可靠」，評分時會參考。
第二，三點中位數：某一格關鍵點突然飛掉，會直接被前後兩格的值換掉，代價只是延遲一格。
第三，One-Euro 濾波。一般的低通濾波只能二選一：壓得穩就會拖，跟得快就會抖。One-Euro 讓截止頻率隨速度升高，站著不動時壓抖動，動起來就放寬；合成資料上的延遲大約 70 到 170 毫秒。
第四，選邊。舊版看哪一側比較清楚，但單側動作要追的是在動的那隻腳。現在是另一側兩秒內擺動超過 15 度、目前這側幾乎沒動，才換邊；換邊時計次也重新同步，不會把跳動算成一下。（約 70 秒）`,
  `訓練怎麼開始？長輩站到鏡頭前之後，要再走回來按螢幕很不方便，按完再走回去，這段過程還可能被誤算成動作。
所以我們用舉手開始。判斷很簡單：手腕比肩膀高 30 像素以上，手腕也沒有比手肘低超過 20 像素，代表手臂是舉起來的，就算舉手。同一隻手持續累計時間，達到 1.5 秒就自動開始；中間放下或換手，計時歸零。
畫面上會有一條進度條，讓使用者知道還要撐多久。（約 35 秒）`,
  `接著是計次。角度軸切成三區：彎曲區、中間地帶、伸直區。以半蹲起為例，彎曲 110 度、伸直 165 度、容許 16 度，所以 126 度以內是彎曲區，149 度以上是伸直區。規則很單純：到過彎曲區，再進入伸直區的那一刻，算一下。
難的是雜訊，所以加了三道防線。第一是遲滯：進彎曲區要到 126 度，離開卻要超過 130 度，角度剛好卡在門檻上抖，不會被當成來回。第二是確認：連續兩格都在新區域才算換區，單一格的突波不算。第三是最短間隔，兩次計次至少隔 600 毫秒。
還有一種情況：有在做，但沒彎到目標就站回來。只要走過中間地帶四成以上、持續 0.4 秒以上，就記成一次「嘗試」，不計次，但會列入品質評分，並用語音提醒「幅度不足」。（約 65 秒）
補充（投影片上已拿掉，用說的）：以半蹲起為例：flexed 110°、extended 165°、tol 16°，所以彎曲區 ≤ 126°、伸直區 ≥ 149°，斜線是 4° 的遲滯帶。`,
  `這些門檻不是寫死的。這張表是系統預設的六個動作：膝屈伸、坐姿膝伸直、坐到站、半蹲、橋式、肩外展，各自看哪個關節、門檻多少。
右邊是醫師端的畫面，醫師可以針對每位病患調組數、次數、彎曲和伸直角度，還有容許誤差。例如剛開完刀的病人彎不到 95 度，醫師就把門檻放寬，等進步了再收緊。
存檔後病患端即時同步。所以醫師調的不是一段文字說明，而是計次真正在用的參數；程式也會把容許誤差限制在兩個門檻差距的四成以內，兩個區域不會重疊。（約 45 秒）
補充（投影片上已拿掉，用說的）：右邊截圖是醫師端「個人化訓練參數」：膝關節屈伸 3 組 × 12 次、95°–160°、±18°。`,
  `以前的品質分數只看有效和無效次數的比例，而舊版的無效次數其實一直記不到，結果分數幾乎都是 100。現在每一下拆成四個分項來評。
活動度占四成，看處方要求的角度範圍，這一下涵蓋了多少，留 5 度誤差，因為姿態估計本身就有幾度誤差。節奏看去程和回程各花多久，單程一秒以上滿分，太快代表在甩。平順度用 SPARC，把速度曲線轉到頻域看有多複雜，一氣呵成大約是負 1.4，中途停頓就會變差。軀幹穩定看身體有沒有跟著歪，只評軀幹應該不動的三個動作。
總分是活動度比例乘上四項的加權平均，所以只做一半幅度，再平順也只拿一半左右，也沒有保底分。右邊是合成資料的結果：標準動作 100 分，用甩的 76、只彎到 112 度 78、又快又淺 61；改版前，這些全部是 100 分三顆星。
疲勞偵測照舊：後三下的間隔比前三下慢 1.7 倍以上，就用語音問要不要休息。這些門檻都是工程預設，還需要治療師幫忙校正。（約 80 秒）
補充（投影片上已拿掉，用說的）：整場取量得清楚、做完的每一下平均，沒有保底分；★★★ ≥ 90、★★ ≥ 75。
補充（投影片上已拿掉，用說的）：軀幹穩定只評膝屈伸、坐姿膝伸直、肩外展；各項門檻是工程預設值，還沒有臨床校正。
補充（投影片上已拿掉，用說的）：右表是合成資料，膝關節每種做 6 下。
補充（投影片上已拿掉，用說的）：疲勞偵測照舊：後 3 下的間隔超過前 3 下的 1.7 倍，就用語音問要不要休息。`,
  `改了這麼多，要怎麼證明比較好？真人影片沒有標準答案，所以先做合成資料：程式產生角度已知的動作，再加上雜訊、突波和不同的更新率，同一份資料分別丟給舊版和新版。
300 場隨機訓練裡，舊版完全數對的只有 43 場，其他 257 場都是多算；新版是 297 場，平均每場只差 0.01 下。人站著不動、每秒來一次突波，舊版一分鐘誤算 29 下，新版 0 下。幅度不夠的嘗試，舊版完全沒有紀錄，新版實際 586 次記到 587 次。品質分數也從一律 100 分，變成依動作好壞落在 61 到 91 分。
這些都是合成資料，雜訊大小是我們假設的，證明的是演算法的行為，不是真人身上的準確度。動作相關的單元測試 12 項全部通過。（約 70 秒）
補充（投影片上已拿掉，用說的）：這是合成資料，驗證的是演算法的行為，不是真人身上的準確度；最彎角度誤差平均 1.2°（95% ≤ 2.2°），30 fps 下計次延遲平均 102 ms。
補充（投影片上已拿掉，用說的）：可用 npm run eval:motion、npm run test:motion 重跑（12 項全數通過）。`,
  `合成資料之外，我們也在真人身上量過角度準不準。
我們找了 5 位身高 155 到 180 公分、體型不同的受測者，做深蹲、T 字伸展和擴胸三個動作。
對照的真值是醫療級量角器量的靜止關節角度，再跟系統算出來的角度比，用平均絕對誤差 MAE 當指標。
結果在室內光源充足的情況下，三個動作的誤差都在 3% 以內，落在臨床關節活動度的判讀範圍裡，跟 Stenum 等人用 2D 影像做步態分析的結論一致。
要老實說，這組實測是在改用 3D 之前、用 2D 角度做的，5 個人、3 個動作，樣本也還小；3D 角度在真機上的準確度，是我們下一步要補量的。（約 50 秒）`,
  `骨架和計次講完了，接下來從演算法回到使用情境與資料設計，回答兩件事：這些數字最後是誰在用？又是怎麼存、怎麼控管的？（約 12 秒）`,
  `先看一天怎麼過。這張泳道圖串起三個角色每天的使用情境，由上到下是醫師、病患、家屬。
醫師開的處方，包括角度門檻，會即時同步到病患的 iPad。病患在島嶼地圖選今天的關卡，看完示範、舉手 1.5 秒開始，鏡頭即時判斷動作有沒有到位，用國語或台語報數；做完看到分數和星等，再回報疼痛 0 到 10 分。
結果上傳後同時送到兩端：醫師在疼痛 7 分以上、好幾天沒練、服藥率低於七成時收到自動通知；家屬看得到完成率和疼痛趨勢，負責的是動機，可以傳打氣、上傳回憶照片。
隔天病患打開 App，就會看到新的處方、家人的打氣，還有隨進度在「時光迴廊」解鎖的照片。整個循環上傳的資料邊界很清楚：只有次數、分數和疼痛，影像和骨架座標都留在 iPad 上。（約 60 秒）`,
  `這張是一次訓練從頭到尾的流程。醫師先設定處方，包括動作、組數、次數、角度門檻和容許誤差。病患選今天的任務、看示範，站好後舉手約 1.5 秒開始。
接著進入逐幀迴圈：每一幀偵測骨架、算角度；如果這一幀沒有可用的關節角度，就提示調整站位，計次狀態不動，等下一幀。
有角度就照門檻判定：先彎到位、再伸直，才算有效一次。一組做完換下一組，全部完成後結算品質和星等，病患補填疼痛分數，最後同步到 Firebase，家屬和醫師就看得到，醫師可以據此調整下一輪處方。（約 50 秒）`,
  `這張是 Use Case 圖，整理三種角色在系統裡能做的事。
左上是病患：群島冒險闖關、跟小伴助手聊天、用藥提醒與打卡、看自己的復健成果與里程碑。其中闖關訓練一定會包含三件事：骨架偵測與計次、語音報數與提醒、結算與疼痛回報，所以用 include 表示。
右邊是醫師或治療師：用人體模型開立復健處方、設定角度門檻、看復健數據分析、排程回診預約。左下是家屬：監看復健動態、發送鼓勵和上傳時光迴廊的照片。
中間兩個是三種角色共用的：帳號登入與綁定，家屬靠邀請碼綁定病患；以及即時通訊與通知，例如疼痛偏高時通知醫師和家屬。接下來我們直接用 iPad 示範病患端的使用流程。（約 45 秒）`,
  `第二張流程圖講三個帳號怎麼綁在一起，泳道一樣是醫師、病患、家屬。
醫師註冊後，系統自動建立一間診所，診所的 ID 就是醫師的帳號 ID，裡面先放 5 位示範病患。醫師選病患、開處方，再產生一組病患邀請碼：6 碼、7 天有效、只能用一次。
病患拿這組碼註冊，規則確認無誤才寫入綁定資料。接著病患在 App 裡按「邀請家人」，產生家屬碼和 QR Code，家屬掃描就能註冊並綁定；家裡如果有兩位長輩，同一個家屬帳號可以再綁第二位。
每一步都由 Firestore 安全規則檢查：同一間診所、同一位病患、角色相符、沒用過、也沒過期。這些邀請碼和綁定關係在資料庫裡長什麼樣，下一頁就是。（約 60 秒）
補充（投影片上已拿掉，用說的）：每一步都有 Firestore 規則把關：同一間診所、同一位病患、角色相符、沒用過也沒過期，才寫得進綁定資料。`,
  `接下來直接用 iPad 示範。（切換到 iPad 畫面）
第一，病患端打開島嶼地圖，選今天的動作、看示範說明。第二，站到鏡頭前舉手約 1.5 秒，系統自動開始。
第三，我們做一次標準的動作，系統語音報數加一；再故意做一次半套，只彎一半就站起來，系統會提醒「幅度不足」，這一下記成無效。
第四，做完看結算畫面的分數和星等，回報疼痛，再切到家屬端和醫師端，看結果已經同步過去。（約 2～3 分鐘，視現場狀況）`,
  `我們用的 Firestore 是文件式資料庫，但設計時還是先畫 ER 模型，把實體和關係想清楚。
這張是帳號與權限的部分，剛才流程圖的每一步都對得上：users 存每個帳號的角色；invites 是邀請碼，記錄哪間診所、哪位病患、誰產生、誰用掉；clinics 是診所，ID 就是醫師的 uid，所以一位醫師就是一間診所。
最關鍵的是 members：帳號加入某間診所時寫一筆，裡面的 patientIds 記錄他能看哪幾位病患。病患帳號只會有一位，家屬可以有好幾位，所以帳號和病患是多對多，靠這個陣列串起來。
左下角是安全規則實際的寫法：讀任何一筆病患資料前，規則都會查這張表，看這位病患在不在你的 patientIds 裡。（約 55 秒）`,
  `這張是病患資料的部分，全部放在「clinics／醫師 uid」底下，一共 14 種，每一筆都帶 patientId。
左邊是處方和訓練：plans 是每個動作的參數，也就是前面講的彎曲、伸直門檻和容許誤差；sessions 是每次訓練的結果，有效次數、幅度不足的次數、品質、星等、各分項分數和疼痛分數。右邊是用藥和服藥紀錄。中間下面是其他九種：回診、對話、打氣、通知、時光迴廊、照片，還有小伴的對話和記憶。
有兩個設計值得提。第一，每筆都帶 patientId，安全規則靠它判斷能不能讀，查詢也一律加上 patientId 條件。第二，文件 ID 由內容組成，像服藥紀錄就是「日期、藥、時段」，處方是「病患、動作」，同一格重送只會覆寫、不會多出一筆，這也是離線補傳不會重複的原因。（約 60 秒）
補充（投影片上已拿掉，用說的）：以上都在 clinics/{醫師 uid}/ 底下；每筆都帶 patientId，規則靠它判斷讀寫。`,
  `這一段最後，把權限和同步收在一起。醫療資料的權限要嚴，限制寫在 Firestore 安全規則裡，不是只靠前端隱藏按鈕：醫師只讀得到自己診所的病患，病患只讀自己，家屬只讀綁定的病患；綁定靠的就是剛才的邀請碼。
居家網路不一定穩，所以訓練結果先寫本機佇列，恢復連線自動補傳；因為文件 ID 由內容組成，重送只會覆寫，不會出現重複紀錄。
這些行為我們寫了資料層自動化測試 7 項、在 Firestore 模擬器上跑安全規則測試 9 項，目前全部通過。（約 45 秒）`,
  `第四段提過的陪伴助手「小伴」，是系統裡第二個邊緣端 AI。醫療場景的 AI，光會回答不夠，還要知道什麼不能答。（約 12 秒）`,
  `這是小伴收到一句話之後的處理順序：先擋、再查、最後才生成。
第一步是隱私防護。問題如果在問其他病患，例如提到別人的姓名、病歷號，或是「別人的用藥」，就直接回「我只能看你自己的資料」，不做檢索，原文也不會送進模型。
第二步，在這位病患自己的索引裡做檢索。第三步依序仲裁：有胸悶、呼吸困難這類緊急字詞，給固定的安全提醒；排第一的是「今天練什麼」「下次回診」這類意圖，交給規則引擎讀 App 的即時資料；排第一的是知識文件而且夠有把握，就原文引用並附出處。
前面都不是，才交給本機的 Qwen2.5 生成，相關文件當參考資料帶進去，輸出還會再檢查一次。沒有 WebGPU 的裝置，就退回規則引擎。（約 60 秒）`,
  `規則引擎前面接的就是這套檢索，也就是 RAG。
語料是每位病患一份：26 條衛教，其中 12 條會依診斷過濾，例如膝關節術後的病人不會看到肩膀手術的條目；再加上 App 說明、他自己的用藥和處方動作，以及 13 種意圖的例句，讓意圖和知識放在同一個排名裡比。
中文斷詞不靠詞典，取單字和相鄰兩個字，單字權重只有 0.35，再做同義詞擴展。檢索分兩路：BM25，加上在本機跑的 multilingual-e5-small 向量模型，兩邊用 RRF 依名次融合。
最重要的是作答門檻：至少命中兩個二字詞、涵蓋率過半，或者向量相似度夠高、而且明顯領先第二名，才直接回答。
右邊是評測。開發集 69 題，直接回答的 43 題全對，39 句不該由知識庫回答的閒聊和意圖，一句都沒被搶答。另外留了一份沒拿來調門檻的保留集，Recall 降到七成，但答錯和誤答一樣是 0，沒把握的就交給規則或模型。我們的原則是：寧可不答，也不答錯。（約 70 秒）
補充（投影片上已拿掉，用說的）：沒把握的題目（開發集 26 題）不硬答，交給規則引擎或語言模型；數字來自 npm run eval:rag，評測集為自編，題數不多。`,
  `至於交給模型直接生成的那條路，我們設了兩種邊界。
左邊是知識邊界，管它說什麼：命中的衛教原文引用，不讓模型改寫，所以審過的句子就是病人看到的句子，下面附出處；衛教依診斷過濾；生成時提示詞只放 App 的即時資料和檢索到的參考，明確要求不加入裡面沒有的醫療建議、不診斷、不開藥；緊急狀況完全不走生成。
右邊是權限邊界，管它看誰的資料，一共四層：最底層是 Firestore 規則，小伴的對話和記憶，病患只能寫自己的；索引層，每位病患一份索引，別人的資料根本不在裡面；輸入層，問到別人就直接拒絕，對話歷史和記憶也先濾掉；輸出層，模型如果講出其他病患的姓名或病歷號，整段換成拒絕，也不寫進記憶。
這些行為都有單元測試，10 項全部通過。（約 65 秒）
補充（投影片上已拿掉，用說的）：小伴檢索與路由的單元測試 10 項（含隱私防護、安全回覆不受檢索影響）全部通過。`,
  `技術和系統都講完了。最後一段放到市場上比一比：國外有沒有人在做？跟他們比，我們站在哪？（約 12 秒）`,
  `先看市場。國外，鏡頭式的數位復健已經是很大的生意：Hinge Health 2025 年營收 5.88 億美元、成長 51%，會員約 78 萬人，去年五月上市；它的 TrueMotion 就是用手機鏡頭做 3D 動作分析，不用感測器。今年一月，Sword Health 以 2.85 億美元併購 Kaia Health，Kaia 的動作教練也是用前鏡頭即時評估姿勢。
台灣這邊，需要的人很多：2024 年符合長照資格的約 55.8 萬人；但全國執業的物理治療師在 2025 年是 9,138 位，而且這是醫院、診所、長照所有場域加起來的數字。
所以國外已經證明「鏡頭加上治療師遠端追蹤」這條路走得通；台灣缺的是聽得懂台語、接得上院所的居家版本。（約 55 秒）
補充（投影片上已拿掉，用說的）：資料來源：Hinge Health 2025 年第四季財報、Sword Health 新聞稿（2026/1/28）、衛福部統計（遠見雜誌引述）。`,
  `跟市面上的產品比。我們挑了國內外 7 個用鏡頭或數位方式做復健的產品，資料都來自各家官網。
前兩列是基本能力：鏡頭即時骨架辨識、不需穿戴，Kemtai、Kaia、Hinge、MotionArc 這些國外產品也都做得到，代表我們的技術跟國際產品同等級。
差別在後面幾列：即時語音回饋有一半的產品有，但用台語這類本土語言引導長輩做復健的，只有我們；AI 對話陪伴也只有我們和 Hinge 有。
一句話總結我們的優勢：一台 iPad、不用穿戴裝置，用台語語音陪長輩在家復健，醫師同步掌握進度。（約 45 秒）`,
  `整理成四個優勢。
第一，兩個 AI 都在裝置上：看動作的骨架模型和小伴都在 iPad 上跑，上傳的只有次數、分數和疼痛。Exer 和 JoiiSports 也不上傳影像，但沒有裝置端的問答助手。
第二，長輩聽得懂：報數、休息提醒、小伴的回覆都有台語，這是比較的產品都沒有的。
第三，處方就是參數：醫師設的角度門檻直接驅動計次，家屬端和自動通知把三方接成循環。
第四，AI 有出處也有邊界：衛教原文引用並附出處，評測 0 答錯，問到別人的資料直接拒絕。
切入點上，我們不打算自己開診所，而是當醫院復健科和物理治療所的居家延伸：治療師開處方，病患在家練，家屬一起看。
我們希望讓在家復健的長輩，身邊多一個看得懂動作、也聽得懂台語的夥伴。（約 60 秒）`,
  `最後附上參考資料來源：背景統計、市場數字、競品比較的官網，以及用到的模型與演算法文獻。（停留幾秒即可）`,
  `以上是我們的報告，謝謝各位老師和同學，歡迎提問。後面還有幾頁備用的技術細節，被問到時再翻。（約 10 秒）`,
  `這是推論迴圈的核心程式。我們用 requestAnimationFrame 每一幀叫一次，但關鍵是這個 busy 旗標：上一幀的推論還沒回來，這一幀就直接跳過。
如果不這樣做，推論比畫面慢的時候，請求會一直排隊，骨架就會越來越落後。丟幀的話，使用者看到的永遠是最新的一幀。
另外幾個細節：maxPoses 設 1，只追蹤一個人；flipHorizontal 設 false，鏡像留給畫面處理；每秒算一次 FPS 顯示在畫面上；偶爾一兩幀失敗不會中斷，連續 30 次失敗才進錯誤畫面讓使用者重試。（約 50 秒）`,
  `BlazePose 偶爾會初始化成功、卻一直回傳空陣列。難的地方是：畫面上沒有點，可能是模型壞了，也可能只是使用者走去拿椅子。
所以我們不是一看到沒點就切換。條件是連續 90 幀、可見點少於 5 個，大約三秒，才臨時建一個 MoveNet，拿同一幀來看。
如果 MoveNet 看得到 5 個點以上，代表人在、是 BlazePose 出問題，就切過去並釋放 BlazePose；如果 MoveNet 也看不到，代表人真的不在，就把 MoveNet 釋放掉，繼續用 BlazePose 等人回來。（約 50 秒）`,
  `這頁講一個很容易踩的坑。前鏡頭的畫面要鏡像，不然使用者舉右手、畫面裡是左手，長輩會很混亂。
我們一開始讓模型也做 flipHorizontal，結果影片鏡像一次、座標又鏡像一次，骨架整個左右錯開。
後來規則定成：模型永遠吃原始影像、輸出原始座標，鏡像只在畫骨架的時候做一次。影片用 object-fit cover 填滿畫面，所以縮放比例取寬高比較大的那個，再加上置中偏移，最後 x 用畫布寬度減掉，就是鏡像。
另外 iPad 是 Retina 螢幕，canvas 會依 devicePixelRatio 放大，線條才不會糊。（約 50 秒）`,
];
