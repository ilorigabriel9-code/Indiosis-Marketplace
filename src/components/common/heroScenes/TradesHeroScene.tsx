import React, { useState } from 'react';
import { motion } from 'motion/react';

interface SceneProps {
  reducedMotion: boolean;
}

const MILESTONES = [
  { idx: 0, label: 'Trade Initiated', time: '09:00', x: 54, tAt: 0.08 },
  { idx: 1, label: 'Exchange Confirmed', time: '10:15', x: 132, tAt: 0.25 },
  { idx: 2, label: 'In Transit', time: '11:40', x: 210, tAt: 0.45 },
  { idx: 3, label: 'Delivered', time: '13:50', x: 288, tAt: 0.65 },
  { idx: 4, label: 'Exchange Completed', time: '14:30', x: 366, tAt: 0.80 },
] as const;

export const TradesHeroScene: React.FC<SceneProps> = ({ reducedMotion }) => {
  const [pinnedStage, setPinnedStage] = useState<number | null>(null);

  return (
    <svg
      viewBox="0 0 420 205"
      className="w-full h-full"
      role="img"
      aria-label="Traceable industrial resource exchange moving sequentially across five verified supply chain milestones"
    >
      <defs>
        <filter id="trades-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Top Header Strip */}
      <text
        x="22"
        y="20"
        fontSize="8.5"
        fontWeight="600"
        letterSpacing="0.06em"
        className="fill-[#525953] dark:fill-[#9CA39D]"
      >
        EXCHANGE TELEMETRY · ROUTE #IND-408
      </text>
      <text
        x="398"
        y="20"
        textAnchor="end"
        fontSize="8"
        fontFamily="'JetBrains Mono', monospace"
        className="fill-[#387F39] dark:fill-[#A2CA71]"
      >
        24.0 t HDPE
      </text>

      {/* Supplier Facility (Origin) */}
      <g>
        <rect
          x="22"
          y="34"
          width="66"
          height="42"
          rx="8"
          className="fill-white dark:fill-[#121412] stroke-[#387F39]/50 dark:stroke-[#A2CA71]/40"
          strokeWidth="1"
        />
        <path
          d="M36 60 V49 L44 53 V49 L52 53 V46 H58 V60 Z"
          fill="none"
          stroke="#387F39"
          className="dark:stroke-[#A2CA71]"
          strokeWidth="1.3"
        />
        <text
          x="55"
          y="71"
          textAnchor="middle"
          fontSize="7.5"
          fontWeight="600"
          className="fill-[#525953] dark:fill-[#9CA39D]"
        >
          Supplier
        </text>
      </g>

      {/* Receiving Facility (Destination) — Illuminates when Delivery Completed */}
      <g>
        <motion.rect
          x="332"
          y="34"
          width="66"
          height="42"
          rx="8"
          className="fill-white dark:fill-[#121412]"
          stroke={pinnedStage === 4 ? '#F4CE14' : '#387F39'}
          strokeWidth={pinnedStage === 4 ? 2 : 1.2}
          filter={pinnedStage === 4 ? 'url(#trades-glow)' : undefined}
          animate={
            reducedMotion || pinnedStage !== null
              ? { strokeOpacity: pinnedStage === 4 ? 1 : 0.45 }
              : {
                  stroke: ['#387F39', '#387F39', '#F4CE14', '#F4CE14', '#387F39'],
                  strokeOpacity: [0.45, 0.45, 1, 1, 0.45],
                }
          }
          transition={{ duration: 9, repeat: Infinity, times: [0, 0.65, 0.78, 0.92, 1] }}
        />
        <rect
          x="348"
          y="46"
          width="14"
          height="14"
          rx="2"
          fill="none"
          stroke="#F4CE14"
          strokeWidth="1.3"
        />
        <rect
          x="365"
          y="49"
          width="14"
          height="11"
          rx="2"
          fill="none"
          stroke="#387F39"
          className="dark:stroke-[#A2CA71]"
          strokeWidth="1.3"
        />
        <text
          x="365"
          y="71"
          textAnchor="middle"
          fontSize="7.5"
          fontWeight="600"
          className="fill-[#080808] dark:fill-white"
        >
          Receiver
        </text>
      </g>

      {/* Route Baseline */}
      <line
        x1="54"
        y1="102"
        x2="366"
        y2="102"
        className="stroke-[#080808]/12 dark:stroke-white/15"
        strokeWidth="3.5"
        strokeLinecap="round"
      />

      {/* Animated Progress Fill Line */}
      <motion.line
        x1="54"
        y1="102"
        x2={pinnedStage !== null ? MILESTONES[pinnedStage].x : 366}
        y2="102"
        stroke="#387F39"
        className="dark:stroke-[#A2CA71]"
        strokeWidth="3.5"
        strokeLinecap="round"
        initial={{ x2: reducedMotion ? 366 : 54 }}
        animate={
          pinnedStage !== null
            ? { x2: MILESTONES[pinnedStage].x }
            : reducedMotion
            ? { x2: 366 }
            : { x2: [54, 132, 210, 288, 366, 366, 54] }
        }
        transition={
          pinnedStage !== null
            ? { type: 'spring', stiffness: 220, damping: 24 }
            : { duration: 9, repeat: Infinity, times: [0.06, 0.25, 0.45, 0.65, 0.80, 0.94, 1], ease: 'easeInOut' }
        }
      />

      {/* Moving Shipment Indicator */}
      {!reducedMotion && pinnedStage === null && (
        <motion.g
          initial={{ x: 54, y: 102, opacity: 0 }}
          animate={{
            x: [54, 132, 210, 288, 366, 366, 54],
            opacity: [0, 1, 1, 1, 1, 0, 0],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            times: [0.04, 0.25, 0.45, 0.65, 0.80, 0.90, 1],
            ease: 'easeInOut',
          }}
        >
          <rect
            x="-7"
            y="-7"
            width="14"
            height="14"
            rx="4"
            fill="#F4CE14"
            stroke="#080808"
            strokeWidth="1.4"
            filter="url(#trades-glow)"
          />
        </motion.g>
      )}

      {/* 5 Sequential Milestones */}
      {MILESTONES.map((step) => {
        const isTopLabel = step.idx % 2 === 1;
        const isPinnedReached = pinnedStage !== null && pinnedStage >= step.idx;

        return (
          <g
            key={step.label}
            className="cursor-pointer"
            onClick={() => setPinnedStage((prev) => (prev === step.idx ? null : step.idx))}
          >
            {/* Milestone Circle */}
            <motion.circle
              cx={step.x}
              cy="102"
              r="9"
              className={
                isPinnedReached
                  ? step.idx === 4
                    ? 'fill-[#F4CE14]'
                    : 'fill-[#387F39] dark:fill-[#A2CA71]'
                  : 'fill-white dark:fill-[#121412]'
              }
              stroke={step.idx === 4 ? '#F4CE14' : '#387F39'}
              strokeWidth="2"
              animate={
                pinnedStage !== null
                  ? { scale: pinnedStage === step.idx ? 1.15 : 1 }
                  : reducedMotion
                  ? { scale: 1 }
                  : {
                      scale: [0.95, 1.15, 1, 0.95],
                      strokeOpacity: [0.35, 1, 1, 0.35],
                    }
              }
              transition={
                pinnedStage !== null
                  ? { duration: 0.2 }
                  : {
                      duration: 9,
                      repeat: Infinity,
                      times: [0, step.tAt, 0.92, 1],
                      ease: 'easeInOut',
                    }
              }
              style={{ transformOrigin: `${step.x}px 102px` }}
            />
            <text
              x={step.x}
              y="105"
              textAnchor="middle"
              fontSize="7.5"
              fontWeight="700"
              className={
                isPinnedReached
                  ? step.idx === 4
                    ? 'fill-[#080808]'
                    : 'fill-white dark:fill-[#080808]'
                  : 'fill-[#080808] dark:fill-white'
              }
            >
              {step.idx + 1}
            </text>

            {/* Timestamp & Label */}
            <motion.g
              animate={
                pinnedStage !== null
                  ? { opacity: isPinnedReached ? 1 : 0.45 }
                  : reducedMotion
                  ? { opacity: 1 }
                  : { opacity: [0.35, 1, 1, 0.35] }
              }
              transition={
                pinnedStage !== null
                  ? { duration: 0.2 }
                  : { duration: 9, repeat: Infinity, times: [0, step.tAt, 0.92, 1] }
              }
            >
              <text
                x={step.x}
                y={isTopLabel ? 84 : 122}
                textAnchor="middle"
                fontSize="7"
                fontFamily="'JetBrains Mono', monospace"
                className="fill-[#525953] dark:fill-[#9CA39D]"
              >
                {step.time}
              </text>
              <text
                x={step.x}
                y={isTopLabel ? 75 : 132}
                textAnchor="middle"
                fontSize="7.5"
                fontWeight="600"
                className={
                  step.idx === 4
                    ? 'fill-[#387F39] dark:fill-[#F4CE14]'
                    : 'fill-[#080808] dark:fill-[#E5E8E4]'
                }
              >
                {step.label}
              </text>
            </motion.g>
          </g>
        );
      })}

      {/* Final Completed Transaction Summary Bar */}
      <motion.g
        initial={{ opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : 6 }}
        animate={
          pinnedStage !== null
            ? { opacity: pinnedStage === 4 ? 1 : 0.3, y: 0 }
            : reducedMotion
            ? { opacity: 1, y: 0 }
            : { opacity: [0, 0, 1, 1, 0], y: [6, 6, 0, 0, 6] }
        }
        transition={
          pinnedStage !== null
            ? { duration: 0.25 }
            : { duration: 9, repeat: Infinity, times: [0, 0.76, 0.83, 0.94, 1], ease: 'easeOut' }
        }
      >
        <rect
          x="22"
          y="150"
          width="376"
          height="40"
          rx="8"
          className="fill-white dark:fill-[#121412] stroke-[#387F39]/50 dark:stroke-[#A2CA71]/45"
          strokeWidth="1"
        />
        <rect x="30" y="159" width="4" height="22" rx="2" fill="#F4CE14" />
        <text
          x="42"
          y="167"
          fontSize="8.5"
          fontWeight="600"
          className="fill-[#080808] dark:fill-white"
        >
          Exchange Completed · Verified Custody Chain
        </text>
        <text
          x="42"
          y="180"
          fontSize="7.5"
          fontFamily="'JetBrains Mono', monospace"
          className="fill-[#525953] dark:fill-[#9CA39D]"
        >
          24.0 t HDPE Regrind · Ikeja → Agbara · Settled 14:30
        </text>
        <text
          x="388"
          y="173"
          textAnchor="end"
          fontSize="8"
          fontWeight="700"
          className="fill-[#387F39] dark:fill-[#A2CA71]"
        >
          Completed
        </text>
      </motion.g>
    </svg>
  );
};
