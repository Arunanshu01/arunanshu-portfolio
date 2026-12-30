import { useState } from 'react';
import { motion } from 'framer-motion';

const SOCIALLENS_MODELS = [
  {
    id: 'nb',
    label: 'NAIVE BAYES',
    descriptor: 'PROBABILISTIC BASELINE',
    bars: [32, 46, 28, 60, 52, 40, 68, 54, 44, 72, 62, 48, 58, 42, 66, 50, 38, 56],
    curve: 'M 10 112 C 90 70, 160 120, 240 80 C 320 42, 380 114, 460 72 C 510 50, 555 88, 590 64',
  },
  {
    id: 'lr',
    label: 'LOGISTIC REG',
    descriptor: 'LINEAR CLASSIFIER',
    bars: [26, 48, 38, 64, 76, 54, 44, 84, 70, 58, 74, 90, 64, 50, 72, 82, 46, 62],
    curve: 'M 10 118 C 90 42, 160 132, 240 62 C 320 4, 380 120, 460 44 C 510 16, 555 68, 590 36',
  },
  {
    id: 'bilstm',
    label: 'BILSTM',
    descriptor: 'BIDIRECTIONAL SEQUENCE',
    bars: [42, 58, 46, 74, 88, 68, 56, 92, 82, 66, 86, 96, 78, 62, 84, 90, 58, 74],
    curve: 'M 10 96 C 90 28, 160 110, 240 42 C 320 -6, 380 96, 460 28 C 510 8, 555 46, 590 22',
  },
];

const SUPPORTED_GESTURES = ['HELLO', 'THANKS', 'YES', 'NO', 'I LOVE YOU'];

export function ProjectVisual({
  type,
  compact = false,
}: {
  type: 'sociallens' | 'signlang';
  compact?: boolean;
}) {
  const [activeModelId, setActiveModelId] = useState<'nb' | 'lr' | 'bilstm'>('lr');
  const [activeGestureIdx, setActiveGestureIdx] = useState<number>(0);

  if (type === 'sociallens') {
    const model =
      SOCIALLENS_MODELS.find((m) => m.id === activeModelId) ?? SOCIALLENS_MODELS[1];

    return (
      <div
        className={`relative w-full h-full bg-[#080808] text-[#F5F5F0] ${
          compact ? 'p-5 md:p-6' : 'p-6 md:p-10'
        } flex flex-col justify-between overflow-hidden select-none`}
      >
        {/* Top Metadata + Interactive Model Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] tracking-[0.2em] text-[#A3A3A3] uppercase border-b border-white/15 pb-3.5">
          <span>SENTIMENT140 · 1.6M RECORDS</span>
          <div className="flex items-center gap-1.5">
            {SOCIALLENS_MODELS.map((m) => {
              const isActive = m.id === activeModelId;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveModelId(m.id as 'nb' | 'lr' | 'bilstm');
                  }}
                  className={`px-2 py-1 border text-[9px] tracking-[0.16em] transition-colors ${
                    isActive
                      ? 'border-white bg-white text-[#050505]'
                      : 'border-white/20 text-[#A3A3A3] hover:border-white/60 hover:text-[#F5F5F0]'
                  }`}
                >
                  {m.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Central Abstract Monochrome Signal Composition */}
        <div className={`my-auto ${compact ? 'py-4' : 'py-8 md:py-10'}`}>
          <div className="flex items-center justify-between font-mono text-[9px] tracking-[0.2em] text-[#737373] uppercase mb-3">
            <span>{model.descriptor}</span>
            <span>ABSTRACT SIGNAL STUDY</span>
          </div>

          <svg
            viewBox="0 0 600 180"
            className={`w-full ${compact ? 'max-h-[125px]' : 'h-auto'} overflow-visible`}
            aria-label="Abstract monochrome sentiment signal visualization"
          >
            <line
              x1="0"
              y1="90"
              x2="600"
              y2="90"
              stroke="rgba(245,245,240,0.18)"
              strokeDasharray="4 6"
            />
            <line
              x1="0"
              y1="30"
              x2="600"
              y2="30"
              stroke="rgba(245,245,240,0.07)"
            />
            <line
              x1="0"
              y1="150"
              x2="600"
              y2="150"
              stroke="rgba(245,245,240,0.07)"
            />

            {model.bars.map((h, i) => {
              const x = i * 33 + 6;
              const barH = h * 0.78;
              return (
                <motion.rect
                  key={`${model.id}-${i}`}
                  x={x}
                  width="18"
                  animate={{ y: 90 - barH / 2, height: barH }}
                  initial={false}
                  fill={i % 4 === 0 ? '#F5F5F0' : 'rgba(245,245,240,0.22)'}
                  transition={{
                    duration: 0.45,
                    delay: i * 0.012,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                />
              );
            })}

            <motion.path
              d={model.curve}
              initial={false}
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.75"
              animate={{ d: model.curve }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            />
          </svg>
        </div>

        {/* Bottom Architectural Readout */}
        <div className="grid grid-cols-3 gap-4 border-t border-white/15 pt-3.5 font-mono text-[10px] tracking-[0.16em] uppercase">
          <div>
            <div className="text-[#737373]">DATASET</div>
            <div className="text-[#F5F5F0] mt-0.5">1.6M RECORDS</div>
          </div>
          <div>
            <div className="text-[#737373]">TF-IDF</div>
            <div className="text-[#F5F5F0] mt-0.5">5,000 FEATURES</div>
          </div>
          <div>
            <div className="text-[#737373]">INSIGHTS</div>
            <div className="text-[#F5F5F0] mt-0.5">TRENDS &amp; TIMING</div>
          </div>
        </div>
      </div>
    );
  }

  // Sign Language Recognition
  const nodes: [number, number][] = [
    [150, 210],
    [118, 185], [96, 156], [82, 128], [68, 102],
    [126, 134], [118, 92], [112, 60], [108, 34],
    [150, 128], [150, 80], [150, 44], [150, 18],
    [174, 134], [182, 92], [188, 60], [192, 38],
    [194, 148], [208, 118], [218, 94], [226, 74],
  ];
  const edges: [number, number][] = [
    [0, 1], [1, 2], [2, 3], [3, 4],
    [0, 5], [5, 6], [6, 7], [7, 8],
    [0, 9], [9, 10], [10, 11], [11, 12],
    [0, 13], [13, 14], [14, 15], [15, 16],
    [0, 17], [17, 18], [18, 19], [19, 20],
    [5, 9], [9, 13], [13, 17],
  ];

  // Subtle highlight node subsets per gesture index (abstract visual emphasis only)
  const highlightedNodes = [
    [0, 4, 8, 12, 16, 20],
    [0, 8, 12, 16],
    [0, 4, 8],
    [0, 4, 8, 12],
    [0, 4, 8, 20],
  ][activeGestureIdx];

  return (
    <div
      className={`relative w-full h-full bg-[#080808] ${
        compact ? 'p-5 md:p-6' : 'p-6 md:p-10'
      } flex flex-col justify-between overflow-hidden select-none`}
    >
      {/* Top Metadata */}
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.2em] text-[#A3A3A3] uppercase border-b border-white/15 pb-3.5">
        <span>MEDIAPIPE · 21 LANDMARKS</span>
        <span className="text-[#F5F5F0]/80">132 FEATURES × 30 FRAMES</span>
      </div>

      {/* Central Landmark Constellation + 30-Frame Buffer */}
      <div
        className={`my-auto ${
          compact ? 'py-4' : 'py-6 md:py-8'
        } grid grid-cols-1 sm:grid-cols-[1fr_164px] gap-6 items-center`}
      >
        <svg
          viewBox="0 0 300 235"
          className={`w-full ${compact ? 'max-w-[230px]' : 'max-w-[290px]'} mx-auto h-auto`}
          aria-label="Abstract 21-point MediaPipe hand landmark mesh"
        >
          <rect
            x="44"
            y="8"
            width="212"
            height="218"
            fill="none"
            stroke="rgba(245,245,240,0.16)"
            strokeDasharray="3 5"
          />
          <path
            d="M44 26 V8 H62 M238 8 H256 V26 M256 208 V226 H238 M62 226 H44 V208"
            fill="none"
            stroke="#F5F5F0"
            strokeWidth="1.2"
          />

          {edges.map(([a, b], idx) => (
            <motion.line
              key={idx}
              x1={nodes[a][0]}
              y1={nodes[a][1]}
              x2={nodes[b][0]}
              y2={nodes[b][1]}
              stroke="rgba(245,245,240,0.5)"
              strokeWidth="1.2"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: idx * 0.016 }}
            />
          ))}

          {nodes.map(([cx, cy], idx) => {
            const isHighlighted = highlightedNodes.includes(idx);
            return (
              <motion.circle
                key={idx}
                cx={cx}
                cy={cy}
                r={isHighlighted ? 4.8 : 2.6}
                fill={isHighlighted ? '#FFFFFF' : '#050505'}
                initial={false}
                animate={{
                  r: isHighlighted ? 4.8 : 2.6,
                  fill: isHighlighted ? '#FFFFFF' : '#050505',
                }}
                stroke="#F5F5F0"
                strokeWidth="1.2"
                transition={{ duration: 0.25 }}
              />
            );
          })}
        </svg>

        {/* 30-Frame Temporal Buffer + Supported Gestures */}
        <div className="space-y-4 font-mono text-[9px] tracking-[0.16em] text-[#A3A3A3] uppercase">
          <div className="space-y-2">
            <div className="flex justify-between">
              <span>SEQUENCE</span>
              <span className="text-[#F5F5F0]">30 FRM</span>
            </div>
            <div className="grid grid-cols-6 gap-1">
              {Array.from({ length: 30 }).map((_, i) => (
                <div
                  key={i}
                  className="aspect-square border border-white/20 transition-colors duration-300"
                  style={{
                    backgroundColor:
                      (i + activeGestureIdx * 2) % 6 === 0 || i > 23
                        ? 'rgba(245,245,240,0.88)'
                        : i % 3 === 0
                        ? 'rgba(245,245,240,0.24)'
                        : 'transparent',
                  }}
                />
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="text-[#737373]">SUPPORTED GESTURES</div>
            <div className="flex flex-wrap gap-1.5">
              {SUPPORTED_GESTURES.map((g, i) => {
                const isActive = i === activeGestureIdx;
                return (
                  <button
                    key={g}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveGestureIdx(i);
                    }}
                    className={`px-1.5 py-0.5 border text-[8.5px] tracking-[0.14em] transition-colors ${
                      isActive
                        ? 'border-white bg-white text-[#050505]'
                        : 'border-white/20 text-[#A3A3A3] hover:border-white/60 hover:text-[#F5F5F0]'
                    }`}
                  >
                    {g}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Readout */}
      <div className="grid grid-cols-3 gap-4 border-t border-white/15 pt-3.5 font-mono text-[10px] tracking-[0.16em] uppercase">
        <div>
          <div className="text-[#737373]">LANDMARKS</div>
          <div className="text-[#F5F5F0] mt-0.5">21 POINTS</div>
        </div>
        <div>
          <div className="text-[#737373]">INPUT TENSOR</div>
          <div className="text-[#F5F5F0] mt-0.5">30 × 132</div>
        </div>
        <div>
          <div className="text-[#737373]">MODEL</div>
          <div className="text-[#F5F5F0] mt-0.5">LSTM</div>
        </div>
      </div>
    </div>
  );
}
