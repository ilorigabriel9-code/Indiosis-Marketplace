import React, { useState } from 'react';
import { motion } from 'motion/react';

interface SceneProps {
  reducedMotion: boolean;
  activeTab?: string;
  onAction?: (action: string, payload?: any) => void;
}

const PHASE_LABELS = [
  { text: 'Resource Available', tStart: 0.0, tPeak: 0.12, tEnd: 0.34, x: 96 },
  { text: 'Demand Identified', tStart: 0.18, tPeak: 0.32, tEnd: 0.56, x: 324 },
  { text: 'Potential Match', tStart: 0.44, tPeak: 0.58, tEnd: 0.78, x: 210 },
  { text: 'Exchange Opportunity', tStart: 0.68, tPeak: 0.80, tEnd: 0.96, x: 210 },
];

export const MarketplaceHeroScene: React.FC<SceneProps> = ({
  reducedMotion,
  activeTab,
  onAction,
}) => {
  const [hoveredSide, setHoveredSide] = useState<'supplier' | 'buyer' | 'match' | null>(null);

  return (
    <svg
      viewBox="0 0 420 205"
      className="w-full h-full"
      role="img"
      aria-label="Industrial resource exchange matching surplus supply with facility demand"
    >
      <defs>
        <linearGradient id="symbiosis-pathway" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#387F39" />
          <stop offset="50%" stopColor="#A2CA71" />
          <stop offset="100%" stopColor="#F4CE14" />
        </linearGradient>
        <filter id="mkt-glow" x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Top Subtle Narrative Caption */}
      <text
        x="210"
        y="20"
        textAnchor="middle"
        fontSize="9"
        fontWeight="600"
        letterSpacing="0.06em"
        className="fill-[#525953] dark:fill-[#9CA39D]"
      >
        SURPLUS TO INDUSTRIAL INPUT EXCHANGE
      </text>

      {/* Primary Symbiosis Conduit Pathway */}
      <path
        d="M 104 102 C 155 62, 265 62, 316 102"
        fill="none"
        className="stroke-[#080808]/10 dark:stroke-white/10"
        strokeWidth="3"
      />
      <path
        d="M 104 102 C 155 142, 265 142, 316 102"
        fill="none"
        className="stroke-[#080808]/10 dark:stroke-white/10"
        strokeWidth="2"
        strokeDasharray="4 4"
      />

      {/* Illuminated Active Match Pathway */}
      <motion.path
        d="M 104 102 C 155 62, 265 62, 316 102"
        fill="none"
        stroke="url(#symbiosis-pathway)"
        strokeWidth={hoveredSide === 'match' ? 3.5 : 2.5}
        filter="url(#mkt-glow)"
        initial={{ pathLength: reducedMotion ? 1 : 0, opacity: reducedMotion ? 0.9 : 0.25 }}
        animate={
          reducedMotion
            ? { pathLength: 1, opacity: 0.95 }
            : {
                pathLength: [0, 0.55, 1, 1, 0],
                opacity: [0.25, 0.9, 1, 0.9, 0.25],
              }
        }
        transition={{
          duration: 7.5,
          repeat: Infinity,
          times: [0, 0.35, 0.65, 0.9, 1],
          ease: 'easeInOut',
        }}
      />

      {/* Secondary Return Value / Telemetry Arc */}
      <motion.path
        d="M 316 102 C 265 142, 155 142, 104 102"
        fill="none"
        stroke="#A2CA71"
        strokeWidth="1.6"
        strokeDasharray="4 4"
        initial={{ opacity: reducedMotion ? 0.55 : 0.2 }}
        animate={
          reducedMotion
            ? { opacity: 0.55 }
            : { opacity: [0.2, 0.2, 0.75, 0.2] }
        }
        transition={{
          duration: 7.5,
          repeat: Infinity,
          times: [0, 0.55, 0.8, 1],
          ease: 'easeInOut',
        }}
      />

      {/* Traveling Surplus Material Packets */}
      {!reducedMotion && (
        <>
          <motion.g
            initial={{ opacity: 0, x: 104, y: 102 }}
            animate={{
              opacity: [0, 1, 1, 0],
              x: [104, 160, 210, 265, 316],
              y: [102, 74, 72, 74, 102],
            }}
            transition={{
              duration: 7.5,
              repeat: Infinity,
              times: [0.06, 0.22, 0.4, 0.54, 0.66],
              ease: 'easeInOut',
            }}
          >
            <polygon points="0,-6 6,0 0,6 -6,0" fill="#F4CE14" stroke="#080808" strokeWidth="1" />
          </motion.g>

          <motion.g
            initial={{ opacity: 0, x: 104, y: 102 }}
            animate={{
              opacity: [0, 1, 1, 0],
              x: [104, 160, 210, 265, 316],
              y: [102, 74, 72, 74, 102],
            }}
            transition={{
              duration: 7.5,
              repeat: Infinity,
              times: [0.18, 0.34, 0.5, 0.64, 0.76],
              ease: 'easeInOut',
            }}
          >
            <circle r="4.5" fill="#387F39" stroke="#A2CA71" strokeWidth="1.2" />
          </motion.g>
        </>
      )}

      {/* Left Facility: Producer / Surplus Supply */}
      <g
        className="cursor-pointer"
        onMouseEnter={() => setHoveredSide('supplier')}
        onMouseLeave={() => setHoveredSide(null)}
        onClick={() => onAction?.('filter', 'supply')}
      >
        <motion.rect
          x="22"
          y="64"
          width="84"
          height="76"
          rx="12"
          className={
            activeTab === 'supply' || hoveredSide === 'supplier'
              ? 'fill-[#EEF1EC] dark:fill-[#1B1F1B] stroke-[#387F39] dark:stroke-[#A2CA71]'
              : 'fill-white dark:fill-[#121412] stroke-[#080808]/15 dark:stroke-white/15'
          }
          strokeWidth={activeTab === 'supply' ? 2 : 1.2}
          whileHover={{ y: -2 }}
        />
        {/* Clean Geometric Factory Icon */}
        <path
          d="M42 110 V94 L53 100 V94 L64 100 V88 H74 V110 Z"
          fill="none"
          stroke="#387F39"
          className="dark:stroke-[#A2CA71]"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <rect x="78" y="84" width="6" height="26" rx="1.5" fill="#A2CA71" fillOpacity="0.65" />
        <text
          x="64"
          y="124"
          textAnchor="middle"
          fontSize="9.5"
          fontWeight="600"
          className="fill-[#080808] dark:fill-white"
        >
          Producer
        </text>
        <text
          x="64"
          y="134"
          textAnchor="middle"
          fontSize="7.5"
          fontFamily="'JetBrains Mono', monospace"
          className="fill-[#387F39] dark:fill-[#A2CA71]"
        >
          +24 t Surplus
        </text>
      </g>

      {/* Center Symbiosis Match Node */}
      <g
        className="cursor-pointer"
        onMouseEnter={() => setHoveredSide('match')}
        onMouseLeave={() => setHoveredSide(null)}
        onClick={() => onAction?.('create')}
      >
        {!reducedMotion && (
          <motion.circle
            cx="210"
            cy="72"
            r="22"
            fill="none"
            stroke="#F4CE14"
            strokeWidth="1.5"
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: [0.85, 1.35, 0.85], opacity: [0, 0.85, 0] }}
            transition={{
              duration: 7.5,
              repeat: Infinity,
              times: [0.44, 0.65, 0.9],
              ease: 'easeInOut',
            }}
            style={{ transformOrigin: '210px 72px' }}
          />
        )}
        <motion.circle
          cx="210"
          cy="72"
          r="16"
          fill="#080808"
          stroke="#F4CE14"
          strokeWidth="1.8"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
        />
        <path
          d="M202 68 H217 L214 65 M218 76 H203 L206 79"
          fill="none"
          stroke="#F4CE14"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Right Facility: Receiving / Demand Plant */}
      <g
        className="cursor-pointer"
        onMouseEnter={() => setHoveredSide('buyer')}
        onMouseLeave={() => setHoveredSide(null)}
        onClick={() => onAction?.('filter', 'demand')}
      >
        <motion.rect
          x="314"
          y="64"
          width="84"
          height="76"
          rx="12"
          className={
            activeTab === 'demand' || hoveredSide === 'buyer'
              ? 'fill-[#EEF1EC] dark:fill-[#1B1F1B] stroke-[#F4CE14]'
              : 'fill-white dark:fill-[#121412] stroke-[#080808]/15 dark:stroke-white/15'
          }
          strokeWidth={activeTab === 'demand' ? 2 : 1.2}
          whileHover={{ y: -2 }}
        />
        {/* Clean Geometric Processor Icon */}
        <rect
          x="336"
          y="88"
          width="16"
          height="22"
          rx="2"
          fill="none"
          stroke="#F4CE14"
          strokeWidth="1.5"
        />
        <rect
          x="356"
          y="93"
          width="20"
          height="17"
          rx="2"
          fill="none"
          stroke="#387F39"
          className="dark:stroke-[#A2CA71]"
          strokeWidth="1.5"
        />
        <text
          x="356"
          y="124"
          textAnchor="middle"
          fontSize="9.5"
          fontWeight="600"
          className="fill-[#080808] dark:fill-white"
        >
          Processor
        </text>
        <text
          x="356"
          y="134"
          textAnchor="middle"
          fontSize="7.5"
          fontFamily="'JetBrains Mono', monospace"
          className="fill-[#7A6200] dark:fill-[#F4CE14]"
        >
          Input Needed
        </text>
      </g>

      {/* Sequential Phase Indicator Labels */}
      {PHASE_LABELS.map((phase, idx) => {
        const isTop = idx < 2;
        const yPos = isTop ? 46 : 158;
        if (reducedMotion) {
          return (
            <text
              key={phase.text}
              x={phase.x}
              y={yPos}
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="600"
              className="fill-[#080808] dark:fill-[#A2CA71]"
            >
              {phase.text}
            </text>
          );
        }

        return (
          <motion.g
            key={phase.text}
            initial={{ opacity: 0, y: 4 }}
            animate={{
              opacity: [0, 1, 1, 0],
              y: [4, 0, 0, -2],
            }}
            transition={{
              duration: 7.5,
              repeat: Infinity,
              times: [phase.tStart, phase.tPeak, phase.tEnd - 0.04, phase.tEnd],
              ease: 'easeInOut',
            }}
          >
            <text
              x={phase.x}
              y={yPos}
              textAnchor="middle"
              fontSize="9"
              fontWeight="600"
              className={
                idx >= 2
                  ? 'fill-[#387F39] dark:fill-[#F4CE14]'
                  : 'fill-[#080808] dark:fill-[#E5E8E4]'
              }
            >
              {phase.text}
            </text>
          </motion.g>
        );
      })}

      {/* Bottom Functional Actions */}
      <g className="cursor-pointer" onClick={() => onAction?.('create')}>
        <rect x="22" y="176" width="90" height="20" rx="10" fill="#A2CA71" />
        <text x="67" y="189" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#080808">
          + Post Surplus / Need
        </text>
      </g>
      <g className="cursor-pointer" onClick={() => onAction?.('trades')}>
        <rect
          x="308"
          y="176"
          width="90"
          height="20"
          rx="10"
          className="fill-white dark:fill-[#121412] stroke-[#080808]/20 dark:stroke-white/20"
          strokeWidth="1"
        />
        <text
          x="353"
          y="189"
          textAnchor="middle"
          fontSize="8.5"
          fontWeight="600"
          className="fill-[#080808] dark:fill-white"
        >
          View Trades →
        </text>
      </g>
    </svg>
  );
};
