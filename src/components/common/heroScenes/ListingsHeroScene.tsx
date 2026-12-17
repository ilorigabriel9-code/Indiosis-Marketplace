import React, { useState } from 'react';
import { motion } from 'motion/react';

interface SceneProps {
  reducedMotion: boolean;
  activeTab?: string;
  onAction?: (action: string, payload?: any) => void;
}

const INVENTORY_ITEMS = [
  {
    id: 'organic',
    category: 'Organic Waste',
    qty: '42 t',
    loc: 'Ikeja',
    accent: '#387F39',
    y: 40,
    sourceY: 42,
    filter: 'supply',
  },
  {
    id: 'plastics',
    category: 'HDPE Plastics',
    qty: '18 t',
    loc: 'Agbara',
    accent: '#A2CA71',
    y: 72,
    sourceY: 42,
    filter: 'supply',
  },
  {
    id: 'metals',
    category: 'Alloy Metals',
    qty: '65 t',
    loc: 'Ladipo',
    accent: '#F4CE14',
    y: 104,
    sourceY: 98,
    filter: 'supply',
  },
  {
    id: 'water',
    category: 'Process Water',
    qty: '120 m³',
    loc: 'Ogun',
    accent: '#387F39',
    y: 136,
    sourceY: 152,
    filter: 'demand',
  },
  {
    id: 'energy',
    category: 'Thermal Energy',
    qty: '14 MW',
    loc: 'Owode',
    accent: '#A2CA71',
    y: 168,
    sourceY: 152,
    filter: 'demand',
  },
] as const;

export const ListingsHeroScene: React.FC<SceneProps> = ({
  reducedMotion,
  activeTab,
  onAction,
}) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <svg
      viewBox="0 0 420 205"
      className="w-full h-full"
      role="img"
      aria-label="Industrial facilities generating structured resource inventory listings"
    >
      <defs>
        <filter id="listings-soft-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Section Labels */}
      <text
        x="20"
        y="19"
        fontSize="9"
        fontWeight="600"
        letterSpacing="0.06em"
        className="fill-[#525953] dark:fill-[#9CA39D]"
      >
        FACILITIES IDENTIFIED
      </text>
      <text
        x="216"
        y="19"
        fontSize="9"
        fontWeight="600"
        letterSpacing="0.06em"
        className="fill-[#387F39] dark:fill-[#A2CA71]"
      >
        STRUCTURED RESOURCE INVENTORY
      </text>

      {/* Left Column: 3 Geometric Industrial Facilities */}
      {/* Facility 1: Sawtooth Plant */}
      <g
        className="cursor-pointer"
        onClick={() => onAction?.('filter', 'supply')}
        onMouseEnter={() => setHoveredId('organic')}
        onMouseLeave={() => setHoveredId(null)}
      >
        <motion.g
          initial={{ opacity: reducedMotion ? 1 : 0.35 }}
          animate={
            reducedMotion
              ? { opacity: 1 }
              : { opacity: [0.35, 1, 1, 0.35] }
          }
          transition={{ duration: 8, repeat: Infinity, times: [0, 0.14, 0.88, 1], ease: 'easeInOut' }}
        >
          <rect
            x="20"
            y="28"
            width="64"
            height="36"
            rx="7"
            className="fill-white dark:fill-[#121412] stroke-[#080808]/20 dark:stroke-white/15"
            strokeWidth="1"
          />
          <path
            d="M32 52 V41 L40 46 V41 L48 46 V39 H54 V52 Z"
            fill="none"
            stroke="#387F39"
            className="dark:stroke-[#A2CA71]"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <rect x="58" y="36" width="5" height="16" rx="1" fill="#A2CA71" fillOpacity="0.6" />
          <text
            x="52"
            y="60"
            textAnchor="middle"
            fontSize="7.5"
            fontWeight="600"
            className="fill-[#525953] dark:fill-[#9CA39D]"
          >
            Plant A
          </text>
        </motion.g>
      </g>

      {/* Facility 2: Silo & Metallurgy Hub */}
      <g
        className="cursor-pointer"
        onClick={() => onAction?.('filter', 'all')}
        onMouseEnter={() => setHoveredId('metals')}
        onMouseLeave={() => setHoveredId(null)}
      >
        <motion.g
          initial={{ opacity: reducedMotion ? 1 : 0.35 }}
          animate={
            reducedMotion
              ? { opacity: 1 }
              : { opacity: [0.35, 1, 1, 0.35] }
          }
          transition={{
            duration: 8,
            repeat: Infinity,
            times: [0, 0.18, 0.88, 1],
            delay: 0.25,
            ease: 'easeInOut',
          }}
        >
          <rect
            x="20"
            y="82"
            width="64"
            height="36"
            rx="7"
            className="fill-white dark:fill-[#121412] stroke-[#080808]/20 dark:stroke-white/15"
            strokeWidth="1"
          />
          <rect x="34" y="92" width="10" height="15" rx="2" fill="none" stroke="#F4CE14" strokeWidth="1.4" />
          <rect x="47" y="95" width="10" height="12" rx="2" fill="none" stroke="#387F39" className="dark:stroke-[#A2CA71]" strokeWidth="1.4" />
          <line x1="60" y1="90" x2="60" y2="107" stroke="#A2CA71" strokeWidth="1.4" />
          <text
            x="52"
            y="114"
            textAnchor="middle"
            fontSize="7.5"
            fontWeight="600"
            className="fill-[#525953] dark:fill-[#9CA39D]"
          >
            Plant B
          </text>
        </motion.g>
      </g>

      {/* Facility 3: Processing & Energy Unit */}
      <g
        className="cursor-pointer"
        onClick={() => onAction?.('filter', 'demand')}
        onMouseEnter={() => setHoveredId('water')}
        onMouseLeave={() => setHoveredId(null)}
      >
        <motion.g
          initial={{ opacity: reducedMotion ? 1 : 0.35 }}
          animate={
            reducedMotion
              ? { opacity: 1 }
              : { opacity: [0.35, 1, 1, 0.35] }
          }
          transition={{
            duration: 8,
            repeat: Infinity,
            times: [0, 0.22, 0.88, 1],
            delay: 0.45,
            ease: 'easeInOut',
          }}
        >
          <rect
            x="20"
            y="136"
            width="64"
            height="36"
            rx="7"
            className="fill-white dark:fill-[#121412] stroke-[#080808]/20 dark:stroke-white/15"
            strokeWidth="1"
          />
          <polygon
            points="35,161 35,149 44,145 53,149 62,145 62,161"
            fill="none"
            stroke="#387F39"
            className="dark:stroke-[#A2CA71]"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <text
            x="52"
            y="168"
            textAnchor="middle"
            fontSize="7.5"
            fontWeight="600"
            className="fill-[#525953] dark:fill-[#9CA39D]"
          >
            Facility C
          </text>
        </motion.g>
      </g>

      {/* Structured Digital Inventory Container */}
      <rect
        x="212"
        y="26"
        width="192"
        height="164"
        rx="10"
        className="fill-white/85 dark:fill-[#121412]/90 stroke-[#080808]/[0.1] dark:stroke-white/[0.1]"
        strokeWidth="1"
      />

      {/* Connecting Extraction Pathways & Animated Resource Cards */}
      {INVENTORY_ITEMS.map((item, idx) => {
        const isHighlighted =
          hoveredId === item.id ||
          (activeTab === 'supply' && item.filter === 'supply') ||
          (activeTab === 'demand' && item.filter === 'demand');

        const pathD = `M 86 ${item.sourceY} C 142 ${item.sourceY}, 152 ${item.y + 8}, 212 ${item.y + 8}`;
        const startOffset = 0.08 + idx * 0.06;
        const arriveOffset = startOffset + 0.24;

        return (
          <g
            key={item.id}
            className="cursor-pointer"
            onMouseEnter={() => setHoveredId(item.id)}
            onMouseLeave={() => setHoveredId(null)}
            onClick={() => onAction?.('filter', item.filter)}
          >
            {/* Fine connecting data line */}
            <motion.path
              d={pathD}
              fill="none"
              stroke={item.accent}
              strokeWidth={isHighlighted ? 1.8 : 1.1}
              strokeDasharray="3 3"
              initial={{ pathLength: reducedMotion ? 1 : 0, opacity: reducedMotion ? 0.55 : 0 }}
              animate={
                reducedMotion
                  ? { pathLength: 1, opacity: isHighlighted ? 0.9 : 0.45 }
                  : {
                      pathLength: [0, 1, 1, 0],
                      opacity: [0, isHighlighted ? 0.9 : 0.55, isHighlighted ? 0.9 : 0.55, 0],
                    }
              }
              transition={{
                duration: 8,
                repeat: Infinity,
                times: [0, arriveOffset, 0.88, 1],
                ease: 'easeInOut',
              }}
            />

            {/* Floating Resource Packet sliding from Facility into Organized Inventory */}
            {!reducedMotion && (
              <motion.g
                initial={{ opacity: 0, x: 92, y: item.sourceY - 6 }}
                animate={{
                  opacity: [0, 1, 1, 0],
                  x: [92, 138, 198, 206],
                  y: [item.sourceY - 6, (item.sourceY + item.y) / 2, item.y + 2, item.y + 2],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  times: [startOffset * 0.7, startOffset + 0.06, arriveOffset, arriveOffset + 0.08],
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <rect
                  width="24"
                  height="12"
                  rx="3"
                  fill={item.accent}
                  filter="url(#listings-soft-glow)"
                />
                <line x1="5" y1="6" x2="19" y2="6" stroke="#080808" strokeOpacity="0.65" strokeWidth="1.5" />
              </motion.g>
            )}

            {/* Organized Digital Inventory Row */}
            <motion.g
              initial={{ opacity: reducedMotion ? 1 : 0.2, x: reducedMotion ? 0 : -12 }}
              animate={
                reducedMotion
                  ? { opacity: 1, x: 0 }
                  : {
                      opacity: [0.22, 0.22, 1, 1, 0.22],
                      x: [-10, -10, 0, 0, -10],
                    }
              }
              transition={{
                duration: 8,
                repeat: Infinity,
                times: [0, startOffset + 0.08, arriveOffset, 0.88, 1],
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <rect
                x="219"
                y={item.y - 4}
                width="178"
                height="24"
                rx="6"
                className={
                  isHighlighted
                    ? 'fill-[#EEF1EC] dark:fill-[#1B1F1B] stroke-[#387F39] dark:stroke-[#A2CA71]'
                    : 'fill-[#F6F7F5] dark:fill-[#181B18] stroke-[#080808]/[0.06] dark:stroke-white/[0.06]'
                }
                strokeWidth="1"
              />
              {/* Category color bar indicator (not a pulsing dot) */}
              <rect x="225" y={item.y + 2} width="3" height="12" rx="1.5" fill={item.accent} />

              {/* Category Name */}
              <text
                x="234"
                y={item.y + 11}
                fontSize="9"
                fontWeight="600"
                className="fill-[#080808] dark:fill-white"
              >
                {item.category}
              </text>

              {/* Quantity & Location */}
              <text
                x="390"
                y={item.y + 11}
                textAnchor="end"
                fontSize="8"
                fontFamily="'JetBrains Mono', monospace"
                className="fill-[#525953] dark:fill-[#9CA39D]"
              >
                {item.qty} · {item.loc}
              </text>
            </motion.g>
          </g>
        );
      })}

      {/* Interactive Footer Actions */}
      <g className="cursor-pointer" onClick={() => onAction?.('create')}>
        <rect x="20" y="180" width="84" height="18" rx="9" fill="#387F39" />
        <text x="62" y="192" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#FFFFFF">
          + Post Resource
        </text>
      </g>
      <g className="cursor-pointer" onClick={() => onAction?.('marketplace')}>
        <rect
          x="110"
          y="180"
          width="94"
          height="18"
          rx="9"
          fill="#F4CE14"
        />
        <text x="157" y="192" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#080808">
          Marketplace →
        </text>
      </g>
    </svg>
  );
};
