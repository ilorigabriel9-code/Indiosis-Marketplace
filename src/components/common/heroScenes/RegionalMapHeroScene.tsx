import React, { useState } from 'react';
import { motion } from 'motion/react';

interface SceneProps {
  reducedMotion: boolean;
  onAction?: (action: string, payload?: any) => void;
}

const HUBS = [
  {
    id: 'agbara',
    label: 'Agbara Hub',
    category: 'Plastics',
    x: 84,
    y: 112,
    lat: 6.582,
    lng: 3.125,
    zoom: 12,
    color: '#F4CE14',
    appearAt: 0.08,
  },
  {
    id: 'ikeja',
    label: 'Ikeja Industrial',
    category: 'Manufacturing',
    x: 196,
    y: 72,
    lat: 6.6012,
    lng: 3.344,
    zoom: 13,
    color: '#387F39',
    appearAt: 0.14,
  },
  {
    id: 'ladipo',
    label: 'Ladipo Metals',
    category: 'Recyclers',
    x: 162,
    y: 142,
    lat: 6.535,
    lng: 3.355,
    zoom: 13,
    color: '#A2CA71',
    appearAt: 0.2,
  },
  {
    id: 'ogun',
    label: 'Ogun Agro-Park',
    category: 'Organics',
    x: 288,
    y: 52,
    lat: 6.678,
    lng: 3.412,
    zoom: 12,
    color: '#387F39',
    appearAt: 0.26,
  },
  {
    id: 'owode',
    label: 'Owode Depot',
    category: 'By-Products',
    x: 330,
    y: 126,
    lat: 6.6025,
    lng: 3.4095,
    zoom: 13,
    color: '#A2CA71',
    appearAt: 0.32,
  },
] as const;

const CORRIDOR_FLOWS = [
  { id: 'f1', from: 'agbara', to: 'ikeja', d: 'M 84 112 Q 134 72, 196 72', color: '#F4CE14', delay: 0.25 },
  { id: 'f2', from: 'ikeja', to: 'ogun', d: 'M 196 72 Q 242 46, 288 52', color: '#387F39', delay: 0.34 },
  { id: 'f3', from: 'ladipo', to: 'ikeja', d: 'M 162 142 Q 170 105, 196 72', color: '#A2CA71', delay: 0.38 },
  { id: 'f4', from: 'ladipo', to: 'owode', d: 'M 162 142 Q 246 154, 330 126', color: '#A2CA71', delay: 0.44 },
  { id: 'f5', from: 'ogun', to: 'owode', d: 'M 288 52 Q 320 84, 330 126', color: '#387F39', delay: 0.48 },
];

export const RegionalMapHeroScene: React.FC<SceneProps> = ({
  reducedMotion,
  onAction,
}) => {
  const [hoveredHub, setHoveredHub] = useState<string | null>(null);

  return (
    <svg
      viewBox="0 0 420 205"
      className="w-full h-full"
      role="img"
      aria-label="Geospatial map revealing interconnected industrial facilities and resource corridors"
    >
      <defs>
        <filter id="geo-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="2.2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Subtle Geospatial Camera Zoom & Drift Layer */}
      <motion.g
        style={{ transformOrigin: '210px 102px' }}
        animate={
          reducedMotion
            ? { scale: 1, x: 0, y: 0 }
            : {
                scale: [1.05, 1.0, 0.98, 1.05],
                x: [-4, 2, 0, -4],
                y: [2, -2, 0, 2],
              }
        }
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* Topographic Contour Arcs & Infrastructure Arteries */}
        <path
          d="M -10 155 C 90 120, 180 185, 290 135 C 350 110, 390 125, 430 95"
          fill="none"
          stroke="#387F39"
          strokeOpacity="0.18"
          strokeWidth="1"
        />
        <path
          d="M 10 42 C 110 75, 210 18, 330 62 C 375 78, 405 58, 430 64"
          fill="none"
          stroke="#A2CA71"
          strokeOpacity="0.2"
          strokeWidth="1"
        />

        {/* Interconnecting Symbiosis Network Lines & Flowing Resource Indicators */}
        {CORRIDOR_FLOWS.map((flow) => {
          const isFocus = hoveredHub === flow.from || hoveredHub === flow.to;
          const fromNode = HUBS.find((h) => h.id === flow.from)!;
          const toNode = HUBS.find((h) => h.id === flow.to)!;

          return (
            <g key={flow.id}>
              <motion.path
                d={flow.d}
                fill="none"
                stroke={flow.color}
                strokeWidth={isFocus ? 2.2 : 1.3}
                filter={isFocus ? 'url(#geo-glow)' : undefined}
                initial={{ pathLength: reducedMotion ? 1 : 0, opacity: reducedMotion ? 0.65 : 0 }}
                animate={
                  reducedMotion
                    ? { pathLength: 1, opacity: isFocus ? 0.95 : 0.55 }
                    : {
                        pathLength: [0, 1, 1, 0],
                        opacity: [0, isFocus ? 0.95 : 0.65, isFocus ? 0.95 : 0.65, 0],
                      }
                }
                transition={{
                  duration: 9,
                  repeat: Infinity,
                  times: [flow.delay * 0.5, flow.delay + 0.16, 0.88, 1],
                  ease: 'easeInOut',
                }}
              />

              {/* Subtle Resource Flow Particle traveling between connected hubs */}
              {!reducedMotion && (
                <motion.circle
                  cx={fromNode.x}
                  cy={fromNode.y}
                  r={isFocus ? 3.8 : 2.8}
                  fill={flow.color}
                  filter="url(#geo-glow)"
                  animate={{
                    cx: [fromNode.x, (fromNode.x + toNode.x) / 2, toNode.x],
                    cy: [fromNode.y, (fromNode.y + toNode.y) / 2 - 12, toNode.y],
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: 3.2,
                    repeat: Infinity,
                    delay: flow.delay * 4,
                    ease: 'easeInOut',
                  }}
                />
              )}
            </g>
          );
        })}

        {/* Spatial Facility & Hub Markers */}
        {HUBS.map((hub) => {
          const isHovered = hoveredHub === hub.id;

          return (
            <g
              key={hub.id}
              className="cursor-pointer"
              onMouseEnter={() => setHoveredHub(hub.id)}
              onMouseLeave={() => setHoveredHub(null)}
              onClick={() => onAction?.('focus', { lat: hub.lat, lng: hub.lng, zoom: hub.zoom })}
            >
              {/* Restrained Radar Halo when appearing */}
              {!reducedMotion && (
                <motion.circle
                  cx={hub.x}
                  cy={hub.y}
                  r="13"
                  fill="none"
                  stroke={hub.color}
                  strokeWidth="1.2"
                  style={{ transformOrigin: `${hub.x}px ${hub.y}px` }}
                  animate={{
                    scale: [0.6, 1.35, 0.6],
                    opacity: [0.7, 0.1, 0.7],
                  }}
                  transition={{
                    duration: 3.2,
                    repeat: Infinity,
                    delay: hub.appearAt * 6,
                    ease: 'easeInOut',
                  }}
                />
              )}

              {/* Spatial Pin Marker */}
              <motion.g
                initial={{ opacity: reducedMotion ? 1 : 0, scale: reducedMotion ? 1 : 0.7 }}
                animate={
                  reducedMotion
                    ? { opacity: 1, scale: 1 }
                    : { opacity: [0, 1, 1, 0.3], scale: [0.7, 1, 1, 0.85] }
                }
                transition={{
                  duration: 9,
                  repeat: Infinity,
                  times: [0, hub.appearAt, 0.9, 1],
                  ease: 'easeInOut',
                }}
                style={{ transformOrigin: `${hub.x}px ${hub.y}px` }}
              >
                <circle
                  cx={hub.x}
                  cy={hub.y}
                  r={isHovered ? 7.5 : 5.5}
                  fill={hub.color}
                  stroke="#080808"
                  strokeWidth="1.5"
                />
                <rect
                  x={hub.x - 36}
                  y={hub.y + 10}
                  width="72"
                  height="22"
                  rx="5"
                  className="fill-white/95 dark:fill-[#121412]/95 stroke-[#080808]/12 dark:stroke-white/15"
                  strokeWidth="0.9"
                />
                <text
                  x={hub.x}
                  y={hub.y + 20}
                  textAnchor="middle"
                  fontSize="7.8"
                  fontWeight="600"
                  className="fill-[#080808] dark:fill-white"
                >
                  {hub.label}
                </text>
                <text
                  x={hub.x}
                  y={hub.y + 29}
                  textAnchor="middle"
                  fontSize="6.5"
                  fontFamily="'JetBrains Mono', monospace"
                  className="fill-[#525953] dark:fill-[#A2CA71]"
                >
                  {hub.category}
                </text>
              </motion.g>
            </g>
          );
        })}
      </motion.g>

      {/* Top Cartography Coordinates & Legend Overlay */}
      <text
        x="14"
        y="17"
        fontSize="8"
        fontFamily="'JetBrains Mono', monospace"
        className="fill-[#525953] dark:fill-[#9CA39D]"
      >
        6.5820° N · 3.3440° E · CORRIDOR GRAPH
      </text>

      {/* Compact Category Indicator Key (Zero-pill clean inline text) */}
      <g fontSize="7.5" className="fill-[#525953] dark:fill-[#9CA39D]">
        <rect x="14" y="186" width="8" height="3" rx="1.5" fill="#387F39" />
        <text x="26" y="190">Organics / Mfg</text>
        <rect x="102" y="186" width="8" height="3" rx="1.5" fill="#A2CA71" />
        <text x="114" y="190">Metals / Recyclers</text>
        <rect x="200" y="186" width="8" height="3" rx="1.5" fill="#F4CE14" />
        <text x="212" y="190">Plastics</text>
        <text x="406" y="190" textAnchor="end" fontWeight="600" className="fill-[#387F39] dark:fill-[#A2CA71]">
          Click hub to focus map
        </text>
      </g>
    </svg>
  );
};
