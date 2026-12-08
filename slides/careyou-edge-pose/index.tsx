import type { ReactNode } from 'react';
import type { DesignSystem, Page, SlideMeta } from '@open-slide/core';
import { Step, Steps, useSlidePageNumber } from '@open-slide/core';
import doctorParams from './assets/doctor-params-right.jpg';
import doctorPrescribe from './assets/doctor-prescribe.jpg';
import familyAnalytics from './assets/family-analytics.jpg';
import islandMap from './assets/island-map.jpg';
import liveExtend from './assets/live-extend.jpg';
import liveFlex from './assets/live-flex.jpg';
import resultShot from './assets/result.jpg';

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
const muted = '#5F6866';
const line = '#E2D8CA';
const card = '#FFFDF8';
const codeBg = '#22302F';
const codeText = '#EDE6DA';
const sky = '#2F6FA8';
const rose = '#B0456A';
const teal = '#0F766E';
const skySoft = '#E4EEF7';
const roseSoft = '#F7E6EC';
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
        fontSize: 20,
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

const Frame = ({ children, bg = 'var(--osd-bg)' }: { children: ReactNode; bg?: string }) => (
  <div style={{ ...fill, position: 'relative', background: bg, color: 'var(--osd-text)' }}>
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
        fontSize: 24,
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
      boxShadow: '0 6px 18px rgba(60, 48, 30, 0.06)',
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
      boxShadow: '0 18px 40px rgba(60, 48, 30, 0.16), 0 0 0 1px rgba(60, 48, 30, 0.08)',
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
      fontSize: 22,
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
  color = '#0F766E',
  faint = false,
}: {
  width: number;
  height: number;
  labels?: boolean;
  highlight?: number[];
  color?: string;
  faint?: boolean;
}) => {
  const hi = new Set(highlight);
  const isHiPair = (a: number, b: number) => hi.has(a) && hi.has(b) && Math.abs(a - b) === 2;
  return (
    <svg viewBox="0 0 420 860" width={width} height={height} style={{ opacity: faint ? 0.32 : 1, display: 'block' }}>
      <ellipse cx={210} cy={94} rx={58} ry={70} fill="none" stroke={tealMid} strokeWidth={2} strokeDasharray="6 7" />
      {PAIRS.map(([a, b]) => (
        <line
          key={`${a}-${b}`}
          x1={KP[a][0]}
          y1={KP[a][1]}
          x2={KP[b][0]}
          y2={KP[b][1]}
          stroke={isHiPair(a, b) ? amberFill : a <= 10 ? tealMid : color}
          strokeWidth={isHiPair(a, b) ? 9 : a <= 10 ? 2.5 : 5}
          strokeLinecap="round"
        />
      ))}
      {KP.map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={hi.has(i) ? 11 : i <= 10 ? 5 : 8}
          fill={hi.has(i) ? amberFill : '#fff'}
          stroke={hi.has(i) ? '#fff' : i <= 10 ? tealMid : color}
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
              fill={hi.has(i) ? amber : '#3E4B49'}
            >
              {i}
            </text>
          );
        })}
      {labels && (
        <text x={280} y={40} fontSize={22} fontFamily={mono} fill="#3E4B49">
          0–10
        </text>
      )}
    </svg>
  );
};

/* ---------- section divider ---------- */

const SectionPage = ({ n, title, q }: { n: string; title: string; q: string }) => (
  <Frame>
    <div style={{ position: 'absolute', right: 150, top: 120 }}>
      <SkeletonFigure width={380} height={778} faint />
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

/* ================= 01 問題與做法 ================= */

const Cover: Page = () => (
  <div style={{ ...fill, position: 'relative', background: 'var(--osd-bg)', color: 'var(--osd-text)' }}>
    <div
      style={{
        position: 'absolute',
        right: -140,
        top: -60,
        width: 920,
        height: 920,
        borderRadius: '50%',
        background: tealSoft,
      }}
    />
    <div style={{ position: 'absolute', right: 200, top: 140 }}>
      <SkeletonFigure width={390} height={798} highlight={[23, 25, 27]} />
    </div>
    <div style={{ position: 'absolute', left: 140, top: 150, width: 1100 }}>
      <div style={{ fontSize: 26, color: amber, letterSpacing: '0.18em', fontWeight: 600 }}>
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
      <div style={{ marginTop: 64, fontSize: 28, lineHeight: 1.8 }}>
        <div>
          <span style={{ color: muted, marginRight: 28 }}>指導教授</span>林峰正 老師
        </div>
        <div>
          <span style={{ color: muted, marginRight: 28, letterSpacing: '0.5em' }}>組員</span>
          張溱銍　郭秉庸　魏彣峰　李鈞盛
        </div>
      </div>
    </div>
  </div>
);

const Marker = ({ n, x, y }: { n: string; x: number; y: number }) => (
  <div style={{ position: 'absolute', left: x - 26, top: y - 26 }}>
    <span
      style={{
        width: 52,
        height: 52,
        borderRadius: '50%',
        background: amberFill,
        color: '#fff',
        border: '4px solid #fff',
        boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'var(--osd-font-display)',
        fontWeight: 700,
        fontSize: 26,
        boxSizing: 'border-box',
      }}
    >
      {n}
    </span>
  </div>
);

const Callout = ({ n, value, label }: { n: string; value: string; label: string }) => (
  <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start' }}>
    <NumDot n={n} size={48} bg={amberFill} />
    <div>
      <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 52, fontWeight: 700, lineHeight: 1.1 }}>
        {value}
      </div>
      <div style={{ fontSize: 26, color: muted, marginTop: 10, lineHeight: 1.45 }}>{label}</div>
    </div>
  </div>
);

const FirstLook: Page = () => (
  <Frame>
    <Head eyebrow="實機畫面 · iPad 前鏡頭" title="這是 iPad 鏡頭前的一次半蹲起" />
    <div style={{ position: 'absolute', left: PAD, top: 250 }}>
      <Shot src={liveFlex} w={1100} h={705} alt="半蹲起即時骨架辨識實機畫面" />
      <Marker n="1" x={400} y={300} />
      <Marker n="2" x={812} y={200} />
      <Marker n="3" x={812} y={338} />
      <Marker n="4" x={334} y={31} />
    </div>
    <div
      style={{
        position: 'absolute',
        left: 1290,
        right: PAD,
        top: 280,
        display: 'flex',
        flexDirection: 'column',
        gap: 44,
      }}
    >
      <Callout n="1" value="33 點骨架" label="BlazePose Full，此刻 26 點可見" />
      <Callout n="2" value="125°" label="左膝即時角度，目標 110°–165°" />
      <Callout n="3" value="5 / 10" label="第 2 組，系統自動計次" />
      <Callout n="4" value="38 FPS" label="全在 iPad 上算，影像不上傳" />
    </div>
  </Frame>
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
      <div style={{ fontSize: 40, fontWeight: 700 }}>{title}</div>
      <div style={{ fontSize: 26, color: muted, marginTop: 6 }}>{desc}</div>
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
      <AgendaRow n="02" title="邊緣端骨架感知" desc="模型選型、推論迴圈、備援切換、座標對齊" core />
      <AgendaRow n="03" title="從角度到計次" desc="夾角公式、遮蔽處理、舉手開始、計次狀態機" core />
      <AgendaRow n="04" title="三端照護與資料設計" desc="三方使用流程、資料庫 ER 模型、角色權限" />
      <AgendaRow n="05" title="小伴：有邊界的 AI" desc="規則引擎＋RAG 檢索、知識與權限邊界" core />
      <AgendaRow n="06" title="實驗、市場與結論" desc="準確度、即時性、市場調查與競品、限制與下一步" />
    </div>
  </Frame>
);

const Stat = ({ value, label, note }: { value: string; label: string; note: string }) => (
  <Card style={{ width: 533, height: 300, padding: '40px 40px' }}>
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
    <div style={{ fontSize: 32, fontWeight: 700, marginTop: 16 }}>{label}</div>
    <div style={{ fontSize: 24, color: muted, marginTop: 8 }}>{note}</div>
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
    <p style={{ position: 'absolute', left: PAD, top: 900, margin: 0, fontSize: 20, color: muted }}>
      資料：國家發展委員會人口推估（2024）；Levin et al. (2015)；專題書面報告第一、三章
    </p>
  </Frame>
);

const Barrier = ({
  x,
  tag,
  title,
  big,
  children,
}: {
  x: number;
  tag: string;
  title: string;
  big?: string;
  children: ReactNode;
}) => (
  <Card style={{ position: 'absolute', left: x, top: 262, width: 533, height: 640, padding: '40px 40px' }}>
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
    <ul style={{ listStyleType: 'disc', margin: '24px 0 0', paddingLeft: 30, fontSize: 28, lineHeight: 1.6 }}>{children}</ul>
  </Card>
);

const Barriers: Page = () => (
  <Frame>
    <Head eyebrow="01 問題與做法" title="現有方案卡在三個門檻" />
    <Steps>
      <Step>
        <Barrier x={120} tag="硬體" title="設備太重">
          <li>Kinect、VIVE Tracker、穿戴式感測器</li>
          <li>要買、要空間、要配戴與校正</li>
          <li>一般家庭很難長期擺著用</li>
        </Barrier>
      </Step>
      <Step>
        <Barrier x={693} tag="隱私" title="影像要上雲">
          <li>雲端分析受網路延遲影響</li>
          <li>在家被拍，影像還要上傳</li>
          <li>隱私是長輩採用居家照護科技的首要障礙</li>
        </Barrier>
      </Step>
      <Step>
        <Barrier x={1266} tag="語言" title="聽不懂" big="65.9%">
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
  <Card style={{ width: 533, height: 330, padding: '36px 40px' }}>
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <NumDot n={n} size={56} />
      <Pill color={amber} bg={amberSoft}>
        解決{solves}
      </Pill>
    </div>
    <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 44, fontWeight: 700, marginTop: 22 }}>{title}</div>
    <p style={{ margin: '14px 0 0', fontSize: 28, lineHeight: 1.55 }}>{body}</p>
  </Card>
);

const Chip = ({ children }: { children: ReactNode }) => (
  <span
    style={{
      padding: '12px 26px',
      borderRadius: 999,
      background: card,
      border: `2px solid ${tealMid}`,
      fontSize: 28,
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
    <div style={{ position: 'absolute', left: PAD, right: PAD, top: 650 }}>
      <div style={{ fontSize: 26, color: amber, fontWeight: 700, letterSpacing: '0.1em' }}>研究範圍</div>
      <div style={{ display: 'flex', gap: 18, marginTop: 22, flexWrap: 'wrap' }}>
        <Chip>膝關節屈伸</Chip>
        <Chip>坐姿膝伸直</Chip>
        <Chip>坐到站</Chip>
        <Chip>半蹲起</Chip>
        <Chip>橋式</Chip>
        <Chip>肩關節外展</Chip>
      </div>
      <p style={{ margin: '34px 0 0', fontSize: 26, color: muted, lineHeight: 1.6 }}>
        都是單一鏡頭在 2D 平面就判斷得出來的大關節動作。
        <br />
        系統定位為居家復健輔助與遠端追蹤，不取代醫師診斷與物理治療師評估。
      </p>
    </div>
  </Frame>
);

/* ================= 02 邊緣端骨架感知 ================= */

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
      background: '#fff',
      border: `1px solid ${line}`,
      boxSizing: 'border-box',
    }}
  >
    <NumDot n={n} size={44} />
    <div>
      <div style={{ fontSize: 30, fontWeight: 700, lineHeight: 1.2 }}>{title}</div>
      <div style={{ fontSize: 22, color: muted, marginTop: 4, fontFamily: mono }}>{sub}</div>
    </div>
  </div>
);

const Down = () => (
  <div style={{ height: 24, display: 'flex', justifyContent: 'center', color: tealMid, fontSize: 20, lineHeight: '24px' }}>
    ▼
  </div>
);

const CloudRow = ({ name, desc }: { name: string; desc: string }) => (
  <div style={{ display: 'flex', alignItems: 'baseline', gap: 20, padding: '14px 0', borderBottom: `1px solid ${line}` }}>
    <span style={{ fontFamily: mono, fontSize: 24, fontWeight: 700, width: 250, flexShrink: 0 }}>{name}</span>
    <span style={{ fontSize: 24, color: muted }}>{desc}</span>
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
      <FlowBox n="2" title="BlazePose Full 推論" sub="TensorFlow.js · 33 個關鍵點" />
      <Down />
      <FlowBox n="3" title="關節角度" sub="三點夾角 θ" />
      <Down />
      <FlowBox n="4" title="計次與品質" sub="狀態機 · 品質分數 Q" />
      <Down />
      <FlowBox n="5" title="本機快取＋待同步佇列" sub="斷線先存，恢復後補傳" />
    </Card>

    <div style={{ position: 'absolute', left: 880, top: 470, width: 260, textAlign: 'center' }}>
      <div style={{ fontSize: 24, fontWeight: 700, color: amber }}>只上傳訓練結果</div>
      <div style={{ fontSize: 20, color: muted, marginTop: 4 }}>無影像、無座標</div>
    </div>
    <ArrowH x={880} y={560} w={260} color={amberFill} />
    <ArrowH x={880} y={660} w={260} dir="left" />
    <div style={{ position: 'absolute', left: 880, top: 684, width: 260, textAlign: 'center' }}>
      <div style={{ fontSize: 24, fontWeight: 700, color: 'var(--osd-accent)' }}>處方即時同步</div>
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
        fontSize: 23,
        lineHeight: 1.45,
      }}
    >
      <div style={{ fontFamily: 'var(--osd-font-body)', fontSize: 22, color: tealMid, marginBottom: 10 }}>
        一次訓練上傳的內容（範例）
      </div>
      <div style={{ whiteSpace: 'pre' }}>{'{'}</div>
      <div style={{ whiteSpace: 'pre' }}>{'  "exerciseId": "bridge",'}</div>
      <div style={{ whiteSpace: 'pre' }}>{'  "stars": 3, "quality": 100,'}</div>
      <div style={{ whiteSpace: 'pre' }}>{'  "validReps": 20, "invalidReps": 0,'}</div>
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
    <div style={{ fontSize: 26, color: muted, marginTop: 4, marginBottom: 14 }}>{sub}</div>
    {children}
  </Card>
);

const Models: Page = () => (
  <Frame>
    <Head eyebrow="02 邊緣端骨架感知" title="兩個模型：BlazePose 為主，MoveNet 備援" />
    <ModelCard x={PAD} role="主模型" roleColor="#fff" roleBg="var(--osd-accent)" name="BlazePose Full" sub="細節多，適合全身復健動作">
      <KV k="關鍵點" v="33 點，含手指、腳跟、腳尖" />
      <KV k="執行環境" v="MediaPipe runtime（WebAssembly）" />
      <KV k="模型來源" v="pose_landmark_full.tflite（隨 App 打包）" />
      <KV k="平滑" v={<code style={{ fontFamily: mono, fontSize: 26 }}>enableSmoothing: true</code>} />
      <KV k="使用時機" v="預設使用" />
    </ModelCard>
    <ModelCard x={980} role="備援" roleColor={amber} roleBg={amberSoft} name="MoveNet Lightning" sub="點少但輕，啟動快">
      <KV k="關鍵點" v="17 點（COCO 格式）" />
      <KV k="執行環境" v="TensorFlow.js WebGL，不支援時退 CPU" />
      <KV k="模型來源" v="SinglePose Lightning，預設自 TF Hub 載入" />
      <KV k="平滑" v={<code style={{ fontFamily: mono, fontSize: 26 }}>enableSmoothing: true</code>} />
      <KV k="使用時機" v="BlazePose 健康檢查沒通過時接手" />
    </ModelCard>
    <p style={{ position: 'absolute', left: PAD, right: PAD, top: 900, margin: 0, fontFamily: mono, fontSize: 22, color: muted }}>
      @tensorflow/tfjs 4.22 · @tensorflow-models/pose-detection 2.1 · facingMode: user · 理想 1280×720
    </p>
  </Frame>
);

const Group = ({ color, range, name, desc }: { color: string; range: string; name: string; desc: string }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 24, height: 92, borderBottom: `1px solid ${line}` }}>
    <span style={{ width: 26, height: 26, borderRadius: '50%', background: color, flexShrink: 0 }} />
    <span style={{ width: 150, fontFamily: mono, fontSize: 30, fontWeight: 700 }}>{range}</span>
    <span style={{ width: 240, fontFamily: 'var(--osd-font-display)', fontSize: 34, fontWeight: 700 }}>{name}</span>
    <span style={{ fontSize: 26, color: muted }}>{desc}</span>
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
      <div style={{ fontSize: 26, color: amber, fontWeight: 700, marginTop: 48, marginBottom: 8 }}>
        復健計算用到的三點組（A–B–C，B 是角度頂點）
      </div>
      <TripletRow head joint="關節" left="左側" right="右側" meaning="三點" />
      <TripletRow joint="膝關節" left="23 – 25 – 27" right="24 – 26 – 28" meaning="髖–膝–踝" />
      <TripletRow joint="髖關節" left="11 – 23 – 25" right="12 – 24 – 26" meaning="肩–髖–膝" />
      <TripletRow joint="肩關節" left="23 – 11 – 13" right="24 – 12 – 14" meaning="髖–肩–肘" />
    </div>
  </Frame>
);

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

/* ================= 03 從角度到計次 ================= */

const Sec03: Page = () => <SectionPage n="03" title="從角度到計次" q="33 個點，怎麼變成一次「有效」的動作？" />;

const Vec = ({ children }: { children: ReactNode }) => (
  <b style={{ fontStyle: 'italic', fontFamily: mathFont }}>{children}</b>
);

const JointAngle: Page = () => (
  <Frame>
    <Head eyebrow="03 從角度到計次" title="關節角度：三個點，一個夾角" />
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
      <div style={{ fontSize: 26, color: muted }}>
        <Vec>u</Vec> = A − B，<Vec>v</Vec> = C − B
      </div>
      <Card style={{ marginTop: 22, padding: '24px 36px', background: 'transparent', boxShadow: 'none' }}>
        <div style={{ fontSize: 22, color: muted, marginBottom: 8 }}>課本寫法</div>
        <div style={{ fontFamily: mathFont, fontSize: 40, color: muted }}>
          θ = arccos( <Vec>u</Vec>·<Vec>v</Vec> / (|<Vec>u</Vec>| |<Vec>v</Vec>|) )
        </div>
      </Card>
      <Card style={{ marginTop: 22, padding: '24px 36px', background: tealSoft, border: `2px solid ${tealMid}` }}>
        <div style={{ fontSize: 22, color: 'var(--osd-accent)', fontWeight: 700, marginBottom: 8 }}>程式實作</div>
        <div style={{ fontFamily: mathFont, fontSize: 48, fontWeight: 700 }}>
          θ = atan2( |<Vec>u</Vec> × <Vec>v</Vec>| , <Vec>u</Vec> · <Vec>v</Vec> )
        </div>
        <div style={{ fontFamily: mono, fontSize: 24, color: muted, marginTop: 10 }}>u × v = uₓv_y − u_yvₓ（2D 外積）</div>
      </Card>
      <p style={{ margin: '30px 0 0', fontSize: 28, lineHeight: 1.6 }}>
        腿快伸直時 θ → 180°、cos θ → −1，arccos 在這裡斜率發散，座標一點誤差就被放大；atan2 同時看兩個分量，也不必把值夾回 [−1, 1]。
      </p>
      <p style={{ margin: '18px 0 0', fontSize: 24, color: muted }}>輸出 0–180°，四捨五入成整數度，交給計次狀態機。</p>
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
      <div style={{ fontSize: 28, color: muted, marginTop: 8 }}>{body}</div>
    </div>
    <code
      style={{
        fontFamily: mono,
        fontSize: 24,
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

const Occlusion: Page = () => (
  <Frame>
    <Head eyebrow="03 從角度到計次" title="遮蔽與抖動：先求穩，再求準" />
    <Steps>
      <Step>
        <Layer y={262} n="1" title="時間平滑" body="偵測器開啟模型內建的平滑濾波，壓掉逐幀抖動" code="enableSmoothing: true" />
      </Step>
      <Step>
        <Layer y={430} n="2" title="信心值門檻" body="低於 0.15 的點不拿來算角度；可見與否以 0.25 判斷" code="score < 0.15" />
      </Step>
      <Step>
        <Layer y={598} n="3" title="左右擇優" body="兩側三點的信心值加總，先用清楚的一側，看不到再換邊" code="tripletVisibility()" />
      </Step>
      <Step>
        <Layer y={766} n="4" title="看不到就不判斷" body="角度為 null 時狀態機原地不動，只提示「請調整站位」" code="angle === null" />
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
          手腕比肩膀高 30 px 以上（<code style={{ fontFamily: mono, fontSize: 26 }}>wrist.y &lt; shoulder.y − 30</code>）
        </Rule>
        <Rule>手腕比手肘低不超過 20 px，代表手臂是舉起來的</Rule>
        <Rule>同一隻手持續累計，到 1500 ms 自動開始</Rule>
        <Rule>中途放下或換手，計時歸零</Rule>
      </ul>
      <div style={{ marginTop: 26 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 24, color: muted }}>
          <span>確認進度</span>
          <span style={{ color: amber, fontWeight: 700 }}>0.9 / 1.5 秒</span>
        </div>
        <div style={{ height: 18, borderRadius: 999, background: line, marginTop: 10 }}>
          <div style={{ width: '60%', height: '100%', borderRadius: 999, background: amberFill }} />
        </div>
      </div>
      <Card style={{ marginTop: 40, padding: '26px 34px', background: tealSoft, border: `2px solid ${tealMid}` }}>
        <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 32, fontWeight: 700 }}>為什麼用舉手？</div>
        <p style={{ margin: '10px 0 0', fontSize: 27, lineHeight: 1.55 }}>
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
    <div style={{ position: 'absolute', left, top: 404, width: 120, textAlign: align, fontFamily: mono, fontSize: 22, color: muted }}>
      {label ?? `${deg}°`}
    </div>
  );
};

const Node = ({ x, w, title, sub }: { x: number; w: number; title: string; sub: string }) => (
  <Card style={{ position: 'absolute', left: x, top: 480, width: w, height: 170, padding: '28px 34px' }}>
    <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 40, fontWeight: 700 }}>{title}</div>
    <div style={{ fontSize: 24, color: muted, marginTop: 8, fontFamily: sub.includes('=') ? mono : undefined }}>{sub}</div>
  </Card>
);

const EdgeLabel = ({ x, text }: { x: number; text: string }) => (
  <div style={{ position: 'absolute', left: x, top: 518, width: 160, textAlign: 'center', fontFamily: mono, fontSize: 24, fontWeight: 700, color: 'var(--osd-accent)' }}>
    {text}
  </div>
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
    <p style={{ margin: '14px 0 0', fontSize: 28, lineHeight: 1.55 }}>{body}</p>
  </div>
);

const RepFsm: Page = () => (
  <Frame>
    <Head eyebrow="03 從角度到計次" title="計次狀態機：要先彎到位，伸直才算數" />
    <div style={{ position: 'absolute', left: PAD, top: 252, fontSize: 24, color: muted }}>
      以半蹲起為例：flexed 110°、extended 165°、tol ±16° → 彎到位 θ ≤ 126°，伸直 θ ≥ 149°
    </div>
    <div style={{ position: 'absolute', left: 120, top: 316, width: 924, height: 64, background: tealSoft, borderRadius: '14px 0 0 14px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, fontWeight: 700, color: tealDeep }}>
      彎到位（isFlexed）
    </div>
    <div style={{ position: 'absolute', left: 1044, top: 316, width: 196, height: 64, background: line, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, color: muted }}>
      彎曲中
    </div>
    <div style={{ position: 'absolute', left: 1240, top: 316, width: 126, height: 64, background: '#EFE9DF', borderLeft: `2px dashed ${muted}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, color: muted }}>
      緩衝
    </div>
    <div style={{ position: 'absolute', left: 1366, top: 316, width: 434, height: 64, background: amberSoft, borderRadius: '0 14px 14px 0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, fontWeight: 700, color: amber }}>
      伸直（isExtended）
    </div>
    <Tick deg={60} />
    <Tick deg={90} />
    <Tick deg={110} label="110° flexed" />
    <Tick deg={126} />
    <Tick deg={140} />
    <Tick deg={149} />
    <Tick deg={165} label="165° ext." />
    <Tick deg={180} />
    <Steps>
      <Step>
        <Node x={120} w={420} title="伸直" sub="phase = extended" />
        <ArrowH x={548} y={600} w={144} />
        <EdgeLabel x={540} text="θ < 140°" />
        <Node x={700} w={480} title="彎曲中" sub="phase = bending" />
        <ArrowH x={1188} y={600} w={144} />
        <EdgeLabel x={1180} text="θ ≤ 126°" />
        <Node x={1340} w={460} title="彎到位" sub="phase = flexed" />
      </Step>
      <Step>
        <Outcome x={120} good title="彎到位再伸直 → 有效 +1" body="從「彎到位」回到 θ ≥ 149°：語音報數，等下一輪。" />
        <Outcome x={980} good={false} title="沒彎到位就站回來 → 無效 +1" body="從「彎曲中」直接回到 θ ≥ 149°：語音提醒「幅度不足」。" />
      </Step>
    </Steps>
  </Frame>
);

const ProofCaption = ({ x, w, state, line1, line2 }: { x: number; w: number; state: string; line1: string; line2: string }) => (
  <div style={{ position: 'absolute', left: x, top: 830, width: w }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      <Pill>{state}</Pill>
      <span style={{ fontFamily: mono, fontSize: 26, fontWeight: 700 }}>{line1}</span>
    </div>
    <div style={{ fontSize: 26, color: muted, marginTop: 14 }}>{line2}</div>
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
    <ProofCaption x={PAD} w={783} state="伸直" line1="θ = 180° ≥ 149°" line2="這一輪已彎到位 → 「標準動作！+1 次」（7/10）" />
    <ProofCaption x={958} w={842} state="彎曲" line1="θ = 125° ≤ 126°" line2="彎曲到位，等待伸直 → 「保持彎曲，準備伸直」（5/10）" />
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
      <p style={{ margin: '18px 0 0', fontSize: 24, color: muted, lineHeight: 1.5 }}>
        醫師端「個人化訓練參數」：膝關節屈伸 3 組 × 12 次 · 95°–160° · ±18°
      </p>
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
      存檔 → Firestore → 病患端即時同步，下一次訓練就用新的門檻。
    </p>
  </Frame>
);

const StarRow = ({ cond, stars }: { cond: string; stars: string }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 62, borderBottom: `1px solid ${line}` }}>
    <span style={{ fontFamily: mono, fontSize: 28 }}>{cond}</span>
    <span style={{ fontSize: 34, color: amberFill, letterSpacing: '0.1em' }}>{stars}</span>
  </div>
);

const Bar = ({ i, v, late }: { i: number; v: number; late: boolean }) => {
  const x = 70 + i * 108;
  const h = v * 55;
  return (
    <g>
      <rect x={x} y={262 - h} width={72} height={h} rx={6} fill={late ? amberFill : '#0F766E'} />
      <text x={x + 36} y={262 - h + 32} textAnchor="middle" fontSize={22} fontWeight={700} fontFamily={mono} fill="#fff">
        {v.toFixed(1)}
      </text>
      <text x={x + 36} y={292} textAnchor="middle" fontSize={22} fontFamily={mono} fill={muted}>
        {i + 1}
      </text>
    </g>
  );
};

const QualityFatigue: Page = () => (
  <Frame>
    <Head eyebrow="03 從角度到計次" title="品質分數與疲勞偵測" />
    <Card style={{ position: 'absolute', left: PAD, top: 255, width: 820, height: 700, padding: '34px 44px' }}>
      <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 40, fontWeight: 700 }}>品質分數 Q</div>
      <div style={{ fontFamily: mathFont, fontSize: 34, marginTop: 26, lineHeight: 1.5, whiteSpace: 'nowrap' }}>
        <i>Q</i> = clamp( round( <i>N</i>
        <sub>v</sub> / (<i>N</i>
        <sub>v</sub> + <i>N</i>
        <sub>i</sub>) × 100 ), 55, 100 )
      </div>
      <div style={{ fontSize: 24, color: muted, marginTop: 12 }}>
        N<sub>v</sub> 有效次數 · N<sub>i</sub> 無效次數 · 下限 55 分
      </div>
      <div style={{ fontSize: 26, marginTop: 14, fontFamily: mono }}>
        例：N<sub>v</sub> = 20、N<sub>i</sub> = 2 → 20 / 22 = 90.9 → Q = 91
      </div>
      <div style={{ marginTop: 30 }}>
        <StarRow cond="Q ≥ 90" stars="★★★" />
        <StarRow cond="75 ≤ Q < 90" stars="★★☆" />
        <StarRow cond="Q < 75" stars="★☆☆" />
      </div>
      <p style={{ margin: '28px 0 0', fontSize: 27, lineHeight: 1.55 }}>分數、星等與次數一起上傳，醫師拿來當客觀指標。</p>
    </Card>
    <Card style={{ position: 'absolute', left: 980, top: 255, width: 820, height: 700, padding: '34px 44px' }}>
      <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 40, fontWeight: 700 }}>疲勞偵測</div>
      <div style={{ fontSize: 24, color: muted, marginTop: 8 }}>每次有效動作之間的間隔（秒）</div>
      <svg width={740} height={300} style={{ display: 'block', marginTop: 8 }}>
        <line x1={50} y1={262} x2={730} y2={262} stroke={line} strokeWidth={2} />
        <line x1={50} y1={66} x2={730} y2={66} stroke={amber} strokeWidth={3} strokeDasharray="10 8" />
        <text x={50} y={52} fontSize={22} fill={amber} fontFamily={mono}>
          前 3 次平均 × 1.7 = 3.6
        </text>
        <Bar i={0} v={2.1} late={false} />
        <Bar i={1} v={2.0} late={false} />
        <Bar i={2} v={2.2} late={false} />
        <Bar i={3} v={3.3} late />
        <Bar i={4} v={3.8} late />
        <Bar i={5} v={4.0} late />
      </svg>
      <p style={{ margin: '14px 0 0', fontSize: 27, lineHeight: 1.55 }}>
        後 3 次平均 3.7 秒 &gt; 3.6 → 語音詢問：
        <br />
        <b style={{ color: amber }}>「動作變慢了，需要休息一下嗎？」</b>
      </p>
      <p style={{ margin: '10px 0 0', fontSize: 24, color: muted }}>每組最多提醒一次，不會一直打斷。</p>
    </Card>
  </Frame>
);

/* ================= 04 三端照護循環 ================= */

const Sec04: Page = () => <SectionPage n="04" title="三端照護與資料設計" q="骨架算出來的數字，誰在用、存在哪？" />;

const LoopNode = ({ cx, cy, label, role, color }: { cx: number; cy: number; label: string; role: string; color: string }) => (
  <g>
    <circle cx={cx} cy={cy} r={84} fill={color} stroke="#F7F2EA" strokeWidth={8} />
    <text x={cx} y={cy + 4} textAnchor="middle" fontSize={40} fontWeight={700} fill="#fff" fontFamily='"Songti TC", "Noto Serif TC", serif'>
      {label}
    </text>
    <text x={cx} y={cy + 40} textAnchor="middle" fontSize={22} fill="#fff">
      {role}
    </text>
  </g>
);

const LoopArrow = ({ a }: { a: number }) => {
  const r = (a * Math.PI) / 180;
  const x = 340 + 232 * Math.cos(r);
  const y = 340 + 232 * Math.sin(r);
  return <polygon points="-16,-14 16,0 -16,14" fill={tealMid} transform={`translate(${x} ${y}) rotate(${a + 90})`} />;
};

const RoleCard = ({ y, role, color, l1, l2 }: { y: number; role: string; color: string; l1: string; l2: string }) => (
  <Card style={{ position: 'absolute', left: 880, top: y, width: 920, height: 196, borderLeft: `12px solid ${color}`, padding: '28px 40px' }}>
    <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 40, fontWeight: 700, color }}>{role}</div>
    <div style={{ fontSize: 28, marginTop: 12, lineHeight: 1.5 }}>{l1}</div>
    <div style={{ fontSize: 28, lineHeight: 1.5, color: muted }}>{l2}</div>
  </Card>
);

const CareLoop: Page = () => (
  <Frame>
    <Head eyebrow="04 三端照護與資料設計" title="處方 → 訓練 → 回饋 → 調整" />
    <svg style={{ position: 'absolute', left: 110, top: 262 }} width={680} height={680}>
      <circle cx={340} cy={340} r={232} fill="none" stroke={tealMid} strokeWidth={6} />
      <LoopArrow a={-45} />
      <LoopArrow a={45} />
      <LoopArrow a={135} />
      <LoopArrow a={225} />
      <text x={340} y={330} textAnchor="middle" fontSize={26} fill={muted}>
        同一份
      </text>
      <text x={340} y={368} textAnchor="middle" fontSize={26} fill={muted}>
        Firestore 資料
      </text>
      <LoopNode cx={340} cy={108} label="處方" role="醫師" color={sky} />
      <LoopNode cx={572} cy={340} label="訓練" role="病患" color="#0F766E" />
      <LoopNode cx={340} cy={572} label="回饋" role="醫師·家屬" color={amberFill} />
      <LoopNode cx={108} cy={340} label="調整" role="醫師" color={sky} />
    </svg>
    <RoleCard y={262} role="醫師" color={sky} l1="開立處方、設定角度門檻" l2="看依從率與品質，收自動通知" />
    <RoleCard y={490} role="病患" color="#0F766E" l1="島嶼闖關、骨架計次、語音教練" l2="回報疼痛，結果上傳雲端" />
    <RoleCard y={718} role="家屬" color={rose} l1="看完成率與疼痛趨勢、傳打氣" l2="上傳回憶照片，隨復健進度在「時光迴廊」解鎖" />
  </Frame>
);

const Feature = ({ x, title, body }: { x: number; title: string; body: string }) => (
  <Card style={{ position: 'absolute', left: x, top: 818, width: 820, height: 152, padding: '22px 34px' }}>
    <div style={{ fontSize: 28, fontWeight: 700 }}>{title}</div>
    <div style={{ fontSize: 24, color: muted, marginTop: 8, lineHeight: 1.5 }}>{body}</div>
  </Card>
);

const PatientSide: Page = () => (
  <Frame>
    <Head eyebrow="04 三端照護與資料設計" title="病患端：把復健變成每天想打開的事" />
    <div style={{ position: 'absolute', left: PAD, top: 250 }}>
      <Shot src={islandMap} w={860} h={500} alt="病患端 3D 島嶼關卡首頁" />
      <p style={{ margin: '14px 0 0', fontSize: 24, color: muted }}>島嶼關卡：每天的復健動作就是關卡，做完解鎖下一關</p>
    </div>
    <div style={{ position: 'absolute', left: 1020, top: 250 }}>
      <Shot src={resultShot} w={780} h={500} alt="橋式運動完成結算畫面，100 分 20 次" position="center" />
      <p style={{ margin: '14px 0 0', fontSize: 24, color: muted }}>結算：分數、星等、次數、時間，接著回報疼痛 0–10</p>
    </div>
    <Feature x={PAD} title="語音教練（國語／台語）" body="雅婷 TTS：報數、組間休息、疲勞提醒；同一句合成後快取在裝置上。" />
    <Feature x={980} title="小伴：第二個邊緣端 AI" body="先檢索衛教與自己的處方再回答並附出處；聊天用 WebGPU 跑 Qwen2.5（第 05 段）。" />
  </Frame>
);

const SideBlock = ({ x, w, src, alt, title, l1, l2 }: { x: number; w: number; src: string; alt: string; title: string; l1: string; l2: string }) => (
  <div style={{ position: 'absolute', left: x, top: 250, width: w }}>
    <Shot src={src} w={w} h={440} alt={alt} />
    <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 34, fontWeight: 700, marginTop: 28 }}>{title}</div>
    <ul style={{ listStyleType: 'disc', margin: '10px 0 0', paddingLeft: 30, fontSize: 26, lineHeight: 1.6 }}>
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
    <p style={{ margin: '12px 0 0', fontSize: 26, lineHeight: 1.55 }}>{body}</p>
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
      <p style={{ margin: '28px 0 0', fontSize: 26, color: muted, lineHeight: 1.5 }}>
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
      background: '#fff',
      border: `2px solid ${color}`,
      color,
      borderRadius: 999,
      padding: '2px 14px',
      fontSize: 20,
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
      padding: '16px 15px 0',
      boxShadow: '0 4px 12px rgba(60, 48, 30, 0.08)',
    }}
  >
    <span style={{ position: 'absolute', left: -18, top: -18 }}>
      <NumDot n={n} size={36} bg={LANES[lane].color} />
    </span>
    <div style={{ fontSize: 26, fontWeight: 700, lineHeight: 1.3 }}>{title}</div>
    <div style={{ fontSize: 21, color: muted, marginTop: 6, lineHeight: 1.4, whiteSpace: 'pre-line' }}>{sub}</div>
  </div>
);

const FlowNote = ({ children }: { children: ReactNode }) => (
  <p style={{ position: 'absolute', left: PAD, right: PAD, top: 902, margin: 0, fontSize: 26, color: muted, lineHeight: 1.5 }}>
    {children}
  </p>
);

const FlowBind: Page = () => (
  <Frame>
    <Head eyebrow="04 三端照護與資料設計" title="使用者流程①：從邀請碼到綁定" />
    <Lanes />
    <LaneBox lane={0} col={0} n="1" title="註冊醫師帳號" sub={"自動建立診所\n與 5 位示範病患"} />
    <LaneBox lane={0} col={1} n="2" title="選病患、開處方" sub={"動作、組數\n與角度門檻"} />
    <LaneBox lane={0} col={2} n="3" title="產生病患邀請碼" sub={"6 碼・7 天有效\n限用一次"} />
    <LaneBox lane={1} col={3} n="4" title="用邀請碼註冊" sub={"規則驗證通過\n才寫入綁定"} />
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
    <FlowNote>每一步都有 Firestore 規則把關：同一間診所、同一位病患、角色相符、沒用過也沒過期，才寫得進綁定資料。</FlowNote>
  </Frame>
);

const FlowDaily: Page = () => (
  <Frame>
    <Head eyebrow="04 三端照護與資料設計" title="使用者流程②：一天的照護循環" />
    <Lanes />
    <LaneBox lane={0} col={0} n="1" title="開立處方" sub={"動作、組數\n與角度門檻"} />
    <LaneBox lane={1} col={1} n="2" title="選今天的關卡" sub={"看示範\n舉手 1.5 秒開始"} />
    <LaneBox lane={1} col={2} n="3" title="鏡頭計次" sub={"判定有效／無效\n國台語報數"} />
    <LaneBox lane={1} col={3} n="4" title="結算、回報疼痛" sub={"分數、星等\n疼痛 0–10"} />
    <LaneBox lane={0} col={4} n="5" title="收到自動通知" sub={"疼痛 ≥7、多日未練\n服藥 <70%"} />
    <LaneBox lane={2} col={4} n="5" title="看進度與趨勢" sub={"完成率、疼痛\n部位雷達圖"} />
    <LaneBox lane={0} col={5} n="6" title="調整處方" sub={"放寬或收緊\n角度門檻"} />
    <LaneBox lane={2} col={5} n="6" title="傳打氣、傳照片" sub={"出現在病患首頁\n與時光迴廊"} />
    <LaneBox lane={1} col={5} n="7" title="隔天打開 App" sub={"新處方、打氣\n解鎖回憶照片"} />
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
        fontSize: 21,
        fontWeight: 700,
        whiteSpace: 'nowrap',
      }}
    >
      {path}
    </div>
    {fields.map((f) => (
      <div
        key={f.k}
        style={{ height: ENT_ROW, display: 'flex', alignItems: 'center', gap: 10, padding: '0 16px', borderTop: `1px solid ${line}`, fontSize: 20 }}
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
    <Card style={{ position: 'absolute', left: 120, top: 640, width: 460, height: 252, padding: '22px 28px', background: codeBg, border: 'none' }}>
      <div style={{ fontSize: 22, fontWeight: 700, color: tealMid }}>安全規則怎麼用這張表</div>
      <pre style={{ margin: '12px 0 0', fontFamily: mono, fontSize: 20, lineHeight: 1.5, color: codeText }}>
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
        { k: 'validReps・invalidReps', v: '有效／無效' },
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
      <div style={{ fontSize: 22, lineHeight: 1.5 }}>文件 ID 由內容組成：同一格重送只會覆寫，不會多出一筆。</div>
    </Card>
    <Card style={{ position: 'absolute', left: 700, top: 560, width: 520, height: 300, padding: '16px 24px' }}>
      <div style={{ fontSize: 24, fontWeight: 700 }}>其他 9 種，同樣帶 patientId</div>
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
    <FlowNote>
      以上都在 <span style={{ fontFamily: mono }}>clinics/{'{'}醫師 uid{'}'}/</span> 底下；每筆都帶 patientId，規則靠它判斷讀寫，查詢也一律加這個條件。
    </FlowNote>
  </Frame>
);

/* ================= 05 小伴：有邊界的 AI ================= */

const Sec05: Page = () => <SectionPage n="05" title="小伴：有邊界的 AI" q="會回答，也要知道什麼不能答" />;

const RouteNode = ({ x, y, w, h, title, sub }: { x: number; y: number; w: number; h: number; title: string; sub?: string }) => (
  <Card style={{ position: 'absolute', left: x, top: y, width: w, height: h, padding: '16px 22px' }}>
    <div style={{ fontSize: 27, fontWeight: 700, lineHeight: 1.3 }}>{title}</div>
    {sub && <div style={{ fontSize: 22, color: muted, marginTop: 6, lineHeight: 1.4 }}>{sub}</div>}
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
      <div style={{ fontSize: 28, fontWeight: 700 }}>{title}</div>
      <div style={{ fontSize: 22, color: muted, marginTop: 6 }}>{sub}</div>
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
  <Card style={{ position: 'absolute', left: 120, top: y, width: 860, height: 156, padding: '20px 30px', display: 'flex', gap: 24 }}>
    <NumDot n={n} size={48} />
    <div>
      <div style={{ fontSize: 30, fontWeight: 700 }}>{title}</div>
      <div style={{ fontSize: 23, color: muted, marginTop: 6, lineHeight: 1.5 }}>{body}</div>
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
          <span style={{ fontFamily: mathFont, fontSize: 24, color: 'var(--osd-text)' }}>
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
      <p style={{ margin: '22px 0 0', fontSize: 23, color: muted, lineHeight: 1.55 }}>
        沒把握的題目（開發集 26 題）不硬答，交給規則引擎或語言模型。
        <br />
        數字來自 <span style={{ fontFamily: mono }}>npm run eval:rag</span>（BM25）；評測集為自編，題數不多。
      </p>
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
        fontSize: 22,
        fontWeight: 700,
      }}
    >
      {chip}
    </span>
    <span style={{ fontSize: 25, lineHeight: 1.5 }}>{children}</span>
  </div>
);

const BoundColumn = ({ x, color, title, q, children }: { x: number; color: string; title: string; q: string; children: ReactNode }) => (
  <Card style={{ position: 'absolute', left: x, top: 262, width: 820, height: 620, padding: '28px 34px 0', borderTop: `10px solid ${color}` }}>
    <div style={{ display: 'flex', alignItems: 'baseline', gap: 18, marginBottom: 10 }}>
      <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 40, fontWeight: 700, color }}>{title}</span>
      <span style={{ fontSize: 24, color: muted }}>{q}</span>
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
    <FlowNote>小伴檢索與路由的單元測試 10 項（含隱私防護、安全回覆不受檢索影響）全部通過。</FlowNote>
  </Frame>
);

/* ================= 06 實驗、市場與結論 ================= */

const Sec06: Page = () => <SectionPage n="06" title="實驗、市場與結論" q="準不準？夠不夠快？跟別人比呢？" />;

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
    <span style={{ width: 150, fontSize: 26, color: muted }}>{k}</span>
    <span style={{ fontSize: 30 }}>{v}</span>
  </div>
);

const Accuracy: Page = () => (
  <Frame>
    <Head eyebrow="06 實驗、市場與結論" title="準確度：與醫療級量角器對照" />
    <div style={{ position: 'absolute', left: PAD, top: 262, width: 900 }}>
      <SetupItem n="1" k="受測者" v="5 位，身高 155–180 cm、體型不同" />
      <SetupItem n="2" k="動作" v="深蹲、T 字伸展、擴胸" />
      <SetupItem n="3" k="真值" v="醫療級量角器量測的靜止關節角度" />
      <SetupItem n="4" k="環境" v="室內、光源充足" />
      <Card style={{ marginTop: 40, padding: '28px 40px' }}>
        <div style={{ fontSize: 24, color: muted }}>指標：平均絕對誤差</div>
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
        <div style={{ fontSize: 24, color: muted, marginTop: 8 }}>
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
      <p style={{ margin: '16px 0 0', fontSize: 26, color: muted, lineHeight: 1.6 }}>
        落在臨床關節活動度的判讀範圍內，與 Stenum et al.（2021）以 2D 影像做步態分析的結論一致。
      </p>
      <p style={{ margin: '24px 0 0', fontSize: 24, color: amber, lineHeight: 1.6 }}>樣本 5 人 × 3 動作，尚未做臨床驗證。</p>
    </div>
  </Frame>
);

const Metric = ({ value, unit, label, note, warm = false }: { value: string; unit?: string; label: string; note: string; warm?: boolean }) => (
  <Card style={{ width: 540, height: 290, padding: '34px 40px' }}>
    <div style={{ fontFamily: 'var(--osd-font-display)', fontWeight: 700, color: warm ? amber : 'var(--osd-accent)', lineHeight: 1.1 }}>
      <span style={{ fontSize: 84 }}>{value}</span>
      {unit && <span style={{ fontSize: 40, marginLeft: 10 }}>{unit}</span>}
    </div>
    <div style={{ fontSize: 30, fontWeight: 700, marginTop: 18 }}>{label}</div>
    <div style={{ fontSize: 24, color: muted, marginTop: 8 }}>{note}</div>
  </Card>
);

const Latency: Page = () => (
  <Frame>
    <Head eyebrow="06 實驗、市場與結論" title="即時性：中階手機也跑得動" />
    <div style={{ position: 'absolute', left: PAD, top: 252, fontSize: 26, color: muted }}>
      測試裝置：Snapdragon 695 中階手機、4GB RAM（書面報告表 4.1）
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
  <Card style={{ position: 'absolute', left: x, top: y, width: 820, height: 262, padding: '30px 40px' }}>
    <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 76, fontWeight: 700, color, lineHeight: 1.1 }}>{value}</div>
    <div style={{ fontSize: 30, fontWeight: 700, marginTop: 14 }}>{label}</div>
    <div style={{ fontSize: 23, color: muted, marginTop: 8, lineHeight: 1.5 }}>{note}</div>
  </Card>
);

const ColTitle = ({ x, children }: { x: number; children: ReactNode }) => (
  <div style={{ position: 'absolute', left: x, top: 262, fontSize: 28, fontWeight: 700, color: amber, letterSpacing: '0.06em' }}>{children}</div>
);

const MarketDemand: Page = () => (
  <Frame>
    <Head eyebrow="06 實驗、市場與結論" title="市場調查：需求已經被驗證" />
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
    <p style={{ position: 'absolute', left: PAD, top: 948, margin: 0, fontSize: 18, color: muted }}>
      資料：Hinge Health 2025 年第四季財報；Sword Health 新聞稿（2026/1/28）；衛福部統計（遠見雜誌引述）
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
    <span style={{ width: P_LABEL, fontSize: 27, fontWeight: 700, lineHeight: 1.35, paddingRight: 16, boxSizing: 'border-box' }}>{label}</span>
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

const Competitors: Page = () => (
  <Frame>
    <Head eyebrow="06 實驗、市場與結論" title="競品比較：各家做到哪幾格" />
    <div
      style={{
        position: 'absolute',
        left: PAD + P_LABEL + P_COL * 5,
        top: 262,
        width: P_COL,
        height: 574,
        background: tealSoft,
        borderRadius: 16,
      }}
    />
    <div style={{ position: 'absolute', left: PAD, right: PAD, top: 262 }}>
      <div style={{ display: 'flex', alignItems: 'center', height: 96, borderBottom: '2px solid var(--osd-text)' }}>
        <span style={{ width: P_LABEL, fontSize: 24, fontWeight: 700, color: muted }}>比較項目</span>
        {PRODUCTS.map((p) => (
          <span key={p} style={{ width: P_COL, textAlign: 'center', fontSize: 26, fontWeight: 700, color: p === '本系統' ? teal : 'var(--osd-text)' }}>
            {p}
          </span>
        ))}
      </div>
      <MatrixRow
        label="類型"
        h={110}
        cells={['美國數位物理治療', '美歐數位物理治療', '治療師處方 App', '物理治療所＋App', '居家健身', '居家復健＋三端']}
      />
      <MatrixRow label="只用鏡頭、不必穿戴" cells={['yes', 'part', 'yes', 'yes', 'yes', 'yes']} />
      <MatrixRow label="影像只在裝置上處理" cells={['na', 'na', 'yes', 'na', 'yes', 'yes']} />
      <MatrixRow label="醫療人員開處方" cells={['yes', 'yes', 'yes', 'yes', 'no', 'yes']} />
      <MatrixRow label="台語語音引導" cells={['no', 'no', 'no', 'no', 'no', 'yes']} />
    </div>
    <p style={{ position: 'absolute', left: PAD, right: PAD, top: 858, margin: 0, fontSize: 20, color: muted }}>
      ● 有　◐ 部分（以穿戴感測器為主）　○ 沒有　未公開＝查不到公開說明｜依各家官網、App Store 說明與新聞整理，2026 年 12 月查詢
    </p>
    <p
      style={{
        position: 'absolute',
        left: PAD,
        right: PAD,
        top: 908,
        margin: 0,
        fontFamily: 'var(--osd-font-display)',
        fontSize: 32,
        fontWeight: 700,
      }}
    >
      在我們比較的產品裡，四格同時做到的只有本系統；台語這一格，其他五家都沒有。
    </p>
  </Frame>
);

const EdgeCard = ({ x, y, n, title, body }: { x: number; y: number; n: string; title: string; body: string }) => (
  <Card style={{ position: 'absolute', left: x, top: y, width: 820, height: 290, padding: '30px 40px' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
      <NumDot n={n} size={52} />
      <span style={{ fontFamily: 'var(--osd-font-display)', fontSize: 38, fontWeight: 700 }}>{title}</span>
    </div>
    <p style={{ margin: '20px 0 0', fontSize: 27, lineHeight: 1.6, whiteSpace: 'pre-line' }}>{body}</p>
  </Card>
);

const Advantages: Page = () => (
  <Frame>
    <Head eyebrow="06 實驗、市場與結論" title="本專題的優勢與切入點" />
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

const ListCard = ({ x, title, color, children }: { x: number; title: string; color: string; children: ReactNode }) => (
  <Card style={{ position: 'absolute', left: x, top: 262, width: 820, height: 690, padding: '34px 44px', borderTop: `10px solid ${color}` }}>
    <div style={{ fontFamily: 'var(--osd-font-display)', fontSize: 44, fontWeight: 700, color }}>{title}</div>
    <ul style={{ listStyleType: 'disc', margin: '30px 0 0', paddingLeft: 36, fontSize: 31, lineHeight: 1.55 }}>{children}</ul>
  </Card>
);

const Item = ({ children }: { children: ReactNode }) => <li style={{ marginBottom: 30, paddingLeft: 6 }}>{children}</li>;

const Limits: Page = () => (
  <Frame>
    <Head eyebrow="06 實驗、市場與結論" title="限制與下一步" />
    <ListCard x={PAD} title="限制" color={amber}>
      <Item>單鏡頭只有 2D，旋轉與前後方向的動作難判斷</Item>
      <Item>準確度受光線、遮蔽、衣著與鏡頭角度影響</Item>
      <Item>準確度實驗 5 人、3 個動作，尚未臨床驗證</Item>
      <Item>小伴的衛教未經醫療審閱；生成需要 WebGPU</Item>
      <Item>不是醫療器材，不取代專業評估</Item>
    </ListCard>
    <ListCard x={980} title="下一步" color="#0F766E">
      <Item>依完成率與無效次數比例，自動建議醫師調整難度</Item>
      <Item>衛教請治療師審閱，用真實對話擴充評測</Item>
      <Item>加入客語、語速調整與 Android 版</Item>
      <Item>擴充動作庫，嘗試多視角或 3D 姿態估測</Item>
      <Item>與醫療院所合作做臨床試驗</Item>
    </ListCard>
  </Frame>
);

const Takeaway = ({ y, k, text }: { y: number; k: string; text: string }) => (
  <div style={{ position: 'absolute', left: PAD, right: PAD, top: y, height: 140, display: 'flex', alignItems: 'center', gap: 56, borderBottom: `1px solid ${line}` }}>
    <span style={{ width: 260, fontFamily: 'var(--osd-font-display)', fontSize: 64, fontWeight: 700, color: 'var(--osd-accent)' }}>{k}</span>
    <span style={{ flex: 1, fontSize: 34, lineHeight: 1.5 }}>{text}</span>
  </div>
);

const Conclusion: Page = () => (
  <Frame>
    <Head eyebrow="06 實驗、市場與結論" title="結論" />
    <Takeaway y={262} k="邊緣端" text="BlazePose 33 點在裝置上即時推論，影像不上傳，隱私從架構上保證。" />
    <Takeaway y={412} k="可量化" text="角度 → 狀態機 → 有效次數與品質分數，門檻是醫師可以設定的處方參數。" />
    <Takeaway y={562} k="有邊界" text="小伴先檢索再回答並附出處；問到別人的資料就拒絕，評測 0 答錯。" />
    <Takeaway y={712} k="可落地" text="三端同步、角色權限、離線補傳都完成，中階裝置就跑得動。" />
    <p
      style={{
        position: 'absolute',
        left: PAD,
        right: PAD,
        top: 890,
        margin: 0,
        fontFamily: 'var(--osd-font-display)',
        fontSize: 40,
        fontWeight: 700,
        color: amber,
        lineHeight: 1.5,
      }}
    >
      讓在家復健的長輩，身邊多一個看得懂動作、也聽得懂台語的夥伴。
    </p>
  </Frame>
);

const Thanks: Page = () => (
  <div style={{ ...fill, position: 'relative', background: 'var(--osd-bg)', color: 'var(--osd-text)' }}>
    <div style={{ position: 'absolute', right: -140, top: -60, width: 920, height: 920, borderRadius: '50%', background: tealSoft }} />
    <div style={{ position: 'absolute', right: 200, top: 140 }}>
      <SkeletonFigure width={390} height={798} highlight={[23, 25, 27]} />
    </div>
    <div style={{ position: 'absolute', left: 140, top: 260 }}>
      <h1 style={{ margin: 0, fontFamily: 'var(--osd-font-display)', fontSize: 150, fontWeight: 700, letterSpacing: '0.06em' }}>謝謝聆聽</h1>
      <div style={{ fontSize: 56, color: amber, fontWeight: 700, letterSpacing: '0.2em', marginTop: 24 }}>Q &amp; A</div>
      <div style={{ marginTop: 90, fontSize: 28, lineHeight: 1.8 }}>
        <div>
          <span style={{ color: muted, marginRight: 28 }}>指導教授</span>林峰正 老師
        </div>
        <div>
          <span style={{ color: muted, marginRight: 28, letterSpacing: '0.5em' }}>組員</span>
          張溱銍　郭秉庸　魏彣峰　李鈞盛
        </div>
      </div>
    </div>
  </div>
);

export const meta: SlideMeta = {
  title: '基於 TensorFlow 邊緣端點之即時骨架動態感知系統',
  createdAt: '2026-12-05T03:33:34Z',
};

export default [
  Cover,
  FirstLook,
  Agenda,
  Background,
  Barriers,
  Compare,
  Approach,
  Sec02,
  Architecture,
  Models,
  Keypoints,
  InferenceLoop,
  HealthCheck,
  Coordinates,
  Sec03,
  JointAngle,
  Occlusion,
  HandRaise,
  RepFsm,
  LiveProof,
  Prescription,
  QualityFatigue,
  Sec04,
  CareLoop,
  FlowBind,
  FlowDaily,
  PatientSide,
  FamilyDoctor,
  ErAccount,
  ErCare,
  SyncAuth,
  Sec05,
  CompanionRoute,
  CompanionRag,
  CompanionBounds,
  Sec06,
  Accuracy,
  Latency,
  MarketDemand,
  Competitors,
  Advantages,
  Limits,
  Conclusion,
  Thanks,
] satisfies Page[];

export const notes: (string | undefined)[] = [
  `各位老師、同學好，我們是林峰正老師指導的專題小組。
我們的題目是「基於 TensorFlow 邊緣端點之即時骨架動態感知系統」，做出來的 App 叫「倍伴練」。
一句話講完：讓病患在家用一台 iPad 做復健，鏡頭看得懂動作有沒有做到位，而且影像完全不離開這台 iPad。（約 25 秒）`,
  `先看這張實機截圖，這是在 iPad 上做「半蹲起」的畫面。
左上角寫著 BlazePose 33 點、目前看得到 26 點、38 FPS；身上的綠線和黃線是骨架，黃色那段是這個動作要看的腿。
右邊是左膝的即時角度 125 度，目標區間 110 到 165 度，下面的 5/10 是系統自己數的次數。
這些全部是 iPad 自己算的，沒有任何一幀影像上傳。接下來二十分鐘，就是在拆解這個畫面背後怎麼做到的。（約 45 秒）`,
  `今天分六段。先講我們想解決什麼問題；第二、三段是技術核心：模型怎麼在裝置上跑、怎麼把骨架變成角度、再變成有效次數。
第四段看醫師、病患、家屬三端實際怎麼用，還有資料庫怎麼設計；第五段講 AI 助手「小伴」怎麼回答，又怎麼守住知識和權限的邊界；最後是實驗數據、市場調查和結論。（約 25 秒）`,
  `台灣 2025 年已經進入超高齡社會，國發會推估到 2070 年，高齡人口會占 46.5%；65 歲以上的肌少症盛行率也有 6.7% 到 10%。
這些人很多需要長期復健，但物理治療師不可能每天到家裡看。病患一個人在家做，最常見的問題是代償：膝蓋彎不下去，就用腰去湊，看起來有做，其實練錯地方。文獻指出代償會讓有效作功下降三到四成。
所以居家復健真正缺的，是一個在旁邊看、即時告訴你做對沒有的人。（約 45 秒）`,
  `那為什麼不用現成的方案？我們整理出三個門檻。
第一是硬體。Kinect、VIVE Tracker 或穿戴式感測器都很準，但要買設備、要空間、要配戴校正，對一般家庭太重。
第二是隱私。很多復健 App 把影像丟到雲端分析，除了網路延遲，在自己家裡被拍、影像還要上傳，很多長輩直接就不想用了。
第三是語言。普查資料顯示 65 歲以上有 65.9% 日常主要講閩南語，但現有 App 的語音幾乎只有國語或英語。（約 45 秒）`,
  `把這幾種方案放在一起比。穿戴式和深度攝影機延遲低，但要額外硬體；雲端影像分析不用硬體，可是影像要離開裝置，延遲也看網路。
我們要的是右邊這一欄：不用額外硬體、影像不出裝置、回饋延遲低、建置成本低。能同時滿足的做法，就是在使用者自己的裝置上做推論，也就是邊緣運算。（約 35 秒）`,
  `所以我們的設計原則就是把三個門檻反過來。
一，只用一台 iPad，靠前鏡頭，不接任何感測器。二，影像不出裝置，骨架偵測、角度、計次都在 iPad 上做，雲端只收結果。三，長輩看得懂、聽得懂：大字、大按鈕、國台語語音。
範圍上，我們挑了膝屈伸、坐到站、半蹲、橋式、肩外展這類大關節動作，單一鏡頭在平面上就判斷得出來；系統定位是居家輔助和遠端追蹤，不取代醫師診斷。（約 45 秒）`,
  `接下來進入技術核心。這一段要回答的問題是：影像不出裝置，要怎麼做到即時，而且穩？（約 10 秒）`,
  `這是整個系統的資料架構。左邊是 iPad，右邊是 Firebase。
鏡頭影像進來之後，TensorFlow.js 載入本機的 BlazePose 模型抓 33 個關鍵點，算關節角度，判斷有效次數和品質，結果先放進本機佇列。
中間這條線是唯一往外走的資料，就是右邊這段 JSON：動作、星等、品質分數、有效和無效次數、時間、疼痛分數。沒有影像，也沒有關鍵點座標。
反方向，醫師改了處方，會從 Firestore 即時同步回病患的 iPad。（約 45 秒）`,
  `模型的部分，我們用 TensorFlow.js 的 pose-detection 套件，裡面包了兩個模型。
主模型是 BlazePose Full，33 個點，連手指、腳跟、腳尖都有，跑在 MediaPipe 的 WebAssembly runtime 上。模型檔我們直接打包在 App 裡，從本機載入，不需要連網下載。
備援是 MoveNet SinglePose Lightning，只有 17 點，但很輕，跑在 TensorFlow.js 的 WebGL 後端，WebGL 不能用時再退到 CPU。
為什麼要兩個？因為我們在 iPad 實機上遇過 BlazePose 初始化成功、卻一直回傳空結果的情況，後面會講怎麼處理。（約 45 秒）`,
  `這是 BlazePose 的 33 個點。0 到 10 是臉，11 到 22 是肩膀、手肘、手腕和手指，23 到 32 是骨盆、膝蓋、腳踝和腳掌。
復健計算其實只用到其中幾組。像膝蓋角度，就是左邊 23、25、27，也就是髖、膝、踝三個點；髖關節用肩、髖、膝；肩關節用髖、肩、肘。
畫面上那 33 個點都會畫出來給使用者看，但判斷動作只看該動作需要的那三個點。（約 35 秒）`,
  `這是推論迴圈的核心程式。我們用 requestAnimationFrame 每一幀叫一次，但關鍵是這個 busy 旗標：上一幀的推論還沒回來，這一幀就直接跳過。
如果不這樣做，推論比畫面慢的時候，請求會一直排隊，骨架就會越來越落後。丟幀的話，使用者看到的永遠是最新的一幀。
另外幾個細節：maxPoses 設 1，只追蹤一個人；flipHorizontal 設 false，鏡像留給畫面處理；每秒算一次 FPS 顯示在畫面上；偶爾一兩幀失敗不會中斷，連續 30 次失敗才進錯誤畫面讓使用者重試。（約 50 秒）`,
  `剛才說 BlazePose 偶爾會初始化成功、卻一直回傳空陣列。難的地方是：畫面上沒有點，可能是模型壞了，也可能只是使用者走去拿椅子。
所以我們不是一看到沒點就切換。條件是連續 90 幀、可見點少於 5 個，大約三秒，才臨時建一個 MoveNet，拿同一幀來看。
如果 MoveNet 看得到 5 個點以上，代表人在、是 BlazePose 出問題，就切過去並釋放 BlazePose；如果 MoveNet 也看不到，代表人真的不在，就把 MoveNet 釋放掉，繼續用 BlazePose 等人回來。（約 50 秒）`,
  `這頁講一個很容易踩的坑。前鏡頭的畫面要鏡像，不然使用者舉右手、畫面裡是左手，長輩會很混亂。
我們一開始讓模型也做 flipHorizontal，結果影片鏡像一次、座標又鏡像一次，骨架整個左右錯開。
後來規則定成：模型永遠吃原始影像、輸出原始座標，鏡像只在畫骨架的時候做一次。影片用 object-fit cover 填滿畫面，所以縮放比例取寬高比較大的那個，再加上置中偏移，最後 x 用畫布寬度減掉，就是鏡像。
另外 iPad 是 Retina 螢幕，canvas 會依 devicePixelRatio 放大，線條才不會糊。（約 50 秒）`,
  `有了穩定的關鍵點，下一個問題是：33 個點，怎麼變成一次「有效」的動作？（約 10 秒）`,
  `關節角度用三個點算。A 是近端、B 是樞軸、C 是遠端，例如膝蓋就是髖、膝、踝。以 B 為頂點取兩個向量 BA 和 BC，它們的夾角就是關節角度。
課本上的寫法是上面這條 arccos，點積除以兩個長度。我們程式裡用的是下面的 atan2 版本：外積的絕對值當 y、點積當 x。兩者數學上等價，但腿快伸直、角度接近 180 度時，cos 值非常接近 -1，arccos 在那裡很敏感，一點誤差就會放大；atan2 沒有這個問題，也不用另外把值夾在 -1 到 1 之間。
算出來是 0 到 180 度，四捨五入到整數度再交給狀態機。（約 50 秒）`,
  `實際在家裡用，一定會有遮蔽：側身時另一隻腳被擋住、衣服太寬、光線不夠。我們分四層處理。
第一，偵測器開啟 enableSmoothing，用模型內建的時間平滑把逐幀抖動壓下來。第二，信心值低於 0.15 的點不拿來算角度。
第三，左右擇優：同一個關節左右各有一組三點，我們把三點的信心值加總，先用比較清楚的那一側；那側有點看不到，就換另一側。
第四，兩側都算不出來時回傳 null，狀態機原地不動，只提示「偵測不到關節，請調整站位」。寧可這一幀不判斷，也不要拿錯的角度去計次。（約 50 秒）`,
  `訓練怎麼開始？長輩站到鏡頭前之後，要再走回來按螢幕很不方便，按完再走回去，這段過程還可能被誤算成動作。
所以我們用舉手開始。判斷很簡單：手腕比肩膀高 30 像素以上，手腕也沒有比手肘低超過 20 像素，代表手臂是舉起來的，就算舉手。同一隻手持續累計時間，達到 1.5 秒就自動開始；中間放下或換手，計時歸零。
畫面上會有一條進度條，讓使用者知道還要撐多久。（約 35 秒）`,
  `這是計次的核心，一個狀態機。每個動作有兩個門檻：彎曲角度和伸直角度，再加一個容許誤差。
角度小於等於彎曲角度加誤差，算「彎到位」；大於等於伸直角度減誤差，算「伸直」。以半蹲起為例，就是 126 度以內和 149 度以上。
流程是：從伸直開始往下彎，低於 140 度進入「彎曲中」；彎到 126 度以內進入「彎到位」；接著伸直回來的那一刻，判定一次有效，語音報數。
如果只蹲一半就站回來，也就是進了「彎曲中」卻沒彎到位，這一下記成一次無效，語音提醒「幅度不足」。140 度是從伸直門檻往下、兩個門檻差距的四成，站著時骨架的小抖動不會被當成一次動作。半套的動作不算次數，但會被記下來，這是我們跟一般健身 App 只數次數最大的不同。（約 55 秒）`,
  `回到實機畫面驗證一下。半蹲起的設定是彎曲 110 度、伸直 165 度、容許誤差 16 度，所以彎到 126 度以內算到位，回到 149 度以上算伸直。
右邊這張，左膝 125 度，剛好進入彎曲區，左下角提示「保持彎曲，準備伸直」。左邊這張站直到 180 度，判定伸直，而且前面有彎到位，所以跳出「標準動作！+1 次」。
左邊這張上方還有一個橘色提示「動作變慢了，需要休息一下嗎？」，這是疲勞偵測，等一下會講。（約 45 秒）`,
  `這些門檻不是寫死的。這張表是系統預設的六個動作：膝屈伸、坐姿膝伸直、坐到站、半蹲、橋式、肩外展，各自看哪個關節、門檻多少。
右邊是醫師端的畫面，醫師可以針對每位病患調組數、次數、彎曲和伸直角度，還有容許誤差。例如剛開完刀的病人彎不到 95 度，醫師就把門檻放寬，等進步了再收緊。
存檔後病患端即時同步。所以醫師調的不是一段文字說明，而是狀態機真正在用的參數。（約 40 秒）`,
  `整個動作做完，我們給一個品質分數 Q：有效次數除以有效加無效的總次數，乘以 100，下限 55 分；90 分以上三顆星，75 以上兩顆星。例如 20 次有效、2 次無效，20 除以 22 是 90.9，四捨五入 91 分，三顆星。分數和有效、無效次數會一起上傳，給醫師當客觀指標。
另一個是疲勞偵測。我們記下每次有效動作的時間，比較前三次和最後三次的平均間隔，後段慢到 1.7 倍以上，就用語音問「動作變慢了，需要休息一下嗎？」。每組最多提醒一次，不會一直吵。（約 45 秒）`,
  `技術講完，回到使用情境與資料設計。這一段回答兩件事：骨架算出來的這些數字，最後是誰在用？又是怎麼存、怎麼控管的？（約 12 秒）`,
  `系統串起三種角色。醫師開處方，病患在家訓練，結果回饋給醫師和家屬，醫師再依數據調整處方，形成一個循環。
家屬在這個循環裡負責動機：看得到進度，也能傳打氣、上傳回憶照片，照片會隨著病患的復健進度在「時光迴廊」裡一張張解鎖。
這三端看的都是同一份 Firestore 資料，只是權限不同。接下來先用兩張流程圖，看三個角色實際怎麼操作。（約 35 秒）`,
  `第一張流程圖是三個帳號怎麼綁在一起，由上到下是醫師、病患、家屬三條泳道。
醫師註冊後，系統自動建立一間診所，診所的 ID 就是醫師的帳號 ID，裡面先放 5 位示範病患。醫師選病患、開處方，再產生一組病患邀請碼：6 碼、7 天有效、只能用一次。
病患拿這組碼註冊，規則確認無誤才寫入綁定資料。接著病患在 App 裡按「邀請家人」，產生家屬碼和 QR Code，家屬掃描就能註冊並綁定；家裡如果有兩位長輩，同一個家屬帳號可以再綁第二位。
每一步都由 Firestore 安全規則檢查：同一間診所、同一位病患、角色相符、沒用過、也沒過期。（約 55 秒）`,
  `第二張泳道圖，串起綁定之後每天的使用情境。
醫師開的處方，包括角度門檻，會即時同步到病患的 iPad。病患在島嶼地圖選今天的關卡，看完示範、舉手 1.5 秒開始，鏡頭即時判定有效和無效次數，用國語或台語報數；做完看到分數和星等，再回報疼痛 0 到 10 分。
結果上傳後同時送到兩端：醫師端在疼痛 7 分以上、好幾天沒練、服藥率低於七成時收到自動通知；家屬端看得到完成率和疼痛趨勢，可以傳打氣、上傳照片。
隔天病患打開 App，就會看到新的處方、家人的打氣，還有隨進度解鎖的回憶照片。上傳的資料邊界也再強調一次：只有次數、分數和疼痛，影像和骨架座標都留在 iPad 上。（約 55 秒）`,
  `病患端打開是一個 3D 島嶼地圖，每天的復健動作就是關卡，做完一關解鎖下一關，拿星星。
訓練時有語音教練，用雅婷 TTS 做國語和台語，報數、組間休息、動作變慢時的疲勞提醒都會講。做完會看到右邊的結算畫面，分數、星等，再請病患回報疼痛 0 到 10 分，7 分以上會提醒休息並通知醫師。
還有一個陪伴助手「小伴」，是系統裡第二個邊緣端 AI。它會先查衛教知識和病患自己的處方、用藥，有把握就照原文回答並附出處；開放式聊天才交給 iPad 上 WebGPU 跑的 Qwen2.5。小伴怎麼回答、怎麼守住邊界，第五段會詳細講。（約 50 秒）`,
  `左邊是家屬端，家屬綁定病患之後，可以看本週完成率、30 天趨勢、疼痛指數和各部位恢復狀況，也可以傳打氣訊息，會直接出現在病患首頁。
右邊是醫師端開處方的畫面，醫師在人體模型上點要復健的部位，從動作庫挑動作，再設定頻率、組數和角度。
醫師不用每天盯每一位病人：疼痛偏高、好幾天沒練、完成率偏低，系統會自動通知，醫師先處理需要關心的人。（約 40 秒）`,
  `接下來看資料庫。我們用的 Firestore 是文件式資料庫，但設計時還是先畫 ER 模型，把實體和關係想清楚。
這張是帳號與權限的部分。users 存每個帳號的角色；invites 是邀請碼，記錄哪間診所、哪位病患、誰產生、誰用掉；clinics 是診所，ID 就是醫師的 uid，所以一位醫師就是一間診所。
最關鍵的是 members：帳號加入某間診所時寫一筆，裡面的 patientIds 記錄他能看哪幾位病患。病患帳號只會有一位，家屬可以有好幾位，所以帳號和病患是多對多，靠這個陣列串起來。
左下角是安全規則實際的寫法：讀任何一筆病患資料前，規則都會查這張表，看這位病患在不在你的 patientIds 裡。（約 55 秒）`,
  `這張是病患資料的部分，全部放在「clinics／醫師 uid」底下，一共 14 種，每一筆都帶 patientId。
左邊是處方和訓練：plans 是每個動作的參數，也就是前面講的彎曲、伸直門檻和容許誤差；sessions 是每次訓練的結果，有效、無效次數、品質、星等和疼痛分數。右邊是用藥和服藥紀錄。中間下面是其他九種：回診、對話、打氣、通知、時光迴廊、照片，還有小伴的對話和記憶。
有兩個設計值得提。第一，每筆都帶 patientId，安全規則靠它判斷能不能讀，查詢也一律加上 patientId 條件。第二，文件 ID 由內容組成，像服藥紀錄就是「日期、藥、時段」，處方是「病患、動作」，同一格重送只會覆寫、不會多出一筆，這也是離線補傳不會重複的原因。（約 60 秒）`,
  `醫療資料的權限要嚴。登入分醫師、病患、家屬三種身分，限制寫在 Firestore 安全規則裡，不是只靠前端隱藏按鈕：醫師只讀得到自己診所的病患，病患只讀自己，家屬只讀綁定的病患。
綁定靠邀請碼，6 碼、7 天有效、只能用一次，家屬也可以掃 QR Code。
居家網路不一定穩，所以訓練結果先寫本機佇列，恢復連線自動補傳；重送時用同一個文件 ID，所以不會出現重複紀錄。
這些行為我們寫了資料層自動化測試 7 項、在 Firestore 模擬器上跑安全規則測試 9 項，目前全部通過。（約 50 秒）`,
  `接下來講系統裡第二個邊緣端 AI，陪伴助手「小伴」。醫療場景的 AI，會回答還不夠，更重要的是知道什麼不能答。（約 12 秒）`,
  `這是小伴收到一句話之後的處理順序：先擋、再查、最後才生成。
第一步是隱私防護。問題如果在問其他病患，例如提到別人的姓名、病歷號，或是「別人的用藥」，就直接回「我只能看你自己的資料」，不做檢索，原文也不會送進模型。
第二步，在這位病患自己的索引裡做檢索。第三步依序仲裁：有胸悶、呼吸困難這類緊急字詞，給固定的安全提醒；排第一的是「今天練什麼」「下次回診」這類意圖，交給規則引擎讀 App 的即時資料；排第一的是知識文件而且夠有把握，就原文引用並附出處。
前面都不是，才交給本機的 Qwen2.5 生成，相關文件當參考資料帶進去，輸出還會再檢查一次。沒有 WebGPU 的裝置，就退回規則引擎。（約 60 秒）`,
  `規則引擎前面接的就是這套檢索，也就是 RAG。
語料是每位病患一份：26 條衛教，其中 12 條會依診斷過濾，例如膝關節術後的病人不會看到肩膀手術的條目；再加上 App 說明、他自己的用藥和處方動作，以及 13 種意圖的例句，讓意圖和知識放在同一個排名裡比。
中文斷詞不靠詞典，取單字和相鄰兩個字，單字權重只有 0.35，再做同義詞擴展。檢索分兩路：BM25，加上在本機跑的 multilingual-e5-small 向量模型，兩邊用 RRF 依名次融合。
最重要的是作答門檻：至少命中兩個二字詞、涵蓋率過半，或者向量相似度夠高、而且明顯領先第二名，才直接回答。
右邊是評測。開發集 69 題，直接回答的 43 題全對，39 句不該由知識庫回答的閒聊和意圖，一句都沒被搶答。另外留了一份沒拿來調門檻的保留集，Recall 降到七成，但答錯和誤答一樣是 0，沒把握的就交給規則或模型。我們的原則是：寧可不答，也不答錯。（約 70 秒）`,
  `至於交給模型直接生成的那條路，我們設了兩種邊界。
左邊是知識邊界，管它說什麼：命中的衛教原文引用，不讓模型改寫，所以審過的句子就是病人看到的句子，下面附出處；衛教依診斷過濾；生成時提示詞只放 App 的即時資料和檢索到的參考，明確要求不加入裡面沒有的醫療建議、不診斷、不開藥；緊急狀況完全不走生成。
右邊是權限邊界，管它看誰的資料，一共四層：最底層是 Firestore 規則，小伴的對話和記憶，病患只能寫自己的；索引層，每位病患一份索引，別人的資料根本不在裡面；輸入層，問到別人就直接拒絕，對話歷史和記憶也先濾掉；輸出層，模型如果講出其他病患的姓名或病歷號，整段換成拒絕，也不寫進記憶。
這些行為都有單元測試，10 項全部通過。（約 65 秒）`,
  `最後一段，先回答評審最在意的兩個問題：準不準？夠不夠快？再看看市場上的其他產品，和我們的定位。（約 12 秒）`,
  `準確度實驗，我們找了 5 位身高 155 到 180 公分、體型不同的受測者，做深蹲、T 字伸展和擴胸三個動作。
對照的真值是醫療級量角器量的靜止關節角度，再跟系統算出來的角度比，用平均絕對誤差 MAE 當指標。
結果在室內光源充足的情況下，三個動作的誤差都在 3% 以內，落在臨床關節活動度的判讀範圍裡，跟 Stenum 等人用 2D 影像做步態分析的結論一致。
要老實說，5 個人、3 個動作，樣本還很小，這點放在限制裡。（約 45 秒）`,
  `效能測試我們刻意不用 iPad，而是用一支 Snapdragon 695、4GB RAM 的中階手機，看入門裝置撐不撐得住。
單幀骨架推論 18 到 25 毫秒，畫面維持 30 FPS 以上。從做錯動作到語音提示，端對端延遲低於 0.5 秒；雲端分析通常要超過 1 秒。
CPU 平均 15% 到 25%，連續訓練 30 分鐘大約耗電 10%，不會過熱閃退。iPad 上就更寬裕了，前面截圖顯示的是 37、38 FPS。（約 40 秒）`,
  `先看市場。國外，鏡頭式的數位復健已經是很大的生意：Hinge Health 2025 年營收 5.88 億美元、成長 51%，會員約 78 萬人，去年五月上市；它的 TrueMotion 就是用手機鏡頭做 3D 動作分析，不用感測器。今年一月，Sword Health 以 2.85 億美元併購 Kaia Health，Kaia 的動作教練也是用前鏡頭即時評估姿勢。
台灣這邊，需要的人很多：2024 年符合長照資格的約 55.8 萬人；但全國執業的物理治療師在 2025 年是 9,138 位，而且這是醫院、診所、長照所有場域加起來的數字。
所以國外已經證明「鏡頭加上治療師遠端追蹤」這條路走得通；台灣缺的是聽得懂台語、接得上院所的居家版本。（約 55 秒）`,
  `我們挑了五個產品比較。國外三個：Hinge Health、Sword Health、Exer Health；台灣兩個：結合物理治療所的 Youdon 優動，以及居家健身的 JoiiSports，Uniigym 這類健身 App 的情況也和 JoiiSports 類似。
只用鏡頭、不必穿戴，大部分都做得到，Sword 則是以穿戴感測器為主。影像只在裝置上處理，Exer 和 JoiiSports 有明確寫出來，其他三家查不到公開說明，我們就標「未公開」。由醫療人員開處方，除了健身類的 JoiiSports，其他都有。
台語語音這一列，其他五家都沒有。在我們比較的產品裡，四格同時做到的只有本系統。這張表是依各家官網、App Store 說明和新聞整理的，查詢時間是 2026 年 12 月。（約 50 秒）`,
  `整理成四個優勢。
第一，兩個 AI 都在裝置上：看動作的骨架模型和小伴都在 iPad 上跑，上傳的只有次數、分數和疼痛。Exer 和 JoiiSports 也不上傳影像，但沒有裝置端的問答助手。
第二，長輩聽得懂：報數、休息提醒、小伴的回覆都有台語，這是比較的產品都沒有的。
第三，處方就是參數：醫師設的角度門檻直接驅動計次，家屬端和自動通知把三方接成循環。
第四，AI 有出處也有邊界：衛教原文引用並附出處，評測 0 答錯，問到別人的資料直接拒絕。
切入點上，我們不打算自己開診所，而是當醫院復健科和物理治療所的居家延伸：治療師開處方，病患在家練，家屬一起看。（約 55 秒）`,
  `最後講限制。第一，單一鏡頭只有 2D，旋轉或往鏡頭方向的動作判斷不了，所以動作庫目前都是大關節屈伸。第二，準確度會受光線、遮蔽、衣著影響，實驗都在光線充足的室內做。第三，樣本只有 5 人 3 個動作，還沒在真正的病患身上做臨床驗證。第四，小伴的衛教內容是我們自己整理的示範稿，還沒有經過醫療人員審閱，生成的部分也需要支援 WebGPU 的裝置。
下一步，我們想用病患近期的無效次數比例，自動建議醫師調高或調低難度；請治療師審閱衛教，並用真實對話擴充小伴的評測集；加入客語、語速調整和 Android 版；也想試多視角或 3D 姿態估測，最後和醫院合作做臨床試驗。（約 55 秒）`,
  `總結四句話。
第一，邊緣端：33 點骨架在裝置上即時推論，影像不上傳，隱私是從架構上保證的。
第二，可量化：從角度到狀態機，再到有效次數和品質分數，而且門檻是醫師可以設定的處方參數。
第三，有邊界：小伴先檢索再回答並附出處，問到別人的資料就拒絕，評測沒有答錯。
第四，可落地：三端同步、權限和離線補傳都做完，中階裝置就跑得動。
我們希望讓在家復健的長輩，身邊多一個看得懂動作、也聽得懂台語的夥伴。（約 40 秒）`,
  `以上是我們的報告，謝謝各位老師和同學，歡迎提問。（約 10 秒）`,
];
