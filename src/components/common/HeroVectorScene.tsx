import React, { useState, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ListingsHeroScene } from './heroScenes/ListingsHeroScene';
import { MarketplaceHeroScene } from './heroScenes/MarketplaceHeroScene';
import { RegionalMapHeroScene } from './heroScenes/RegionalMapHeroScene';
import { TradesHeroScene } from './heroScenes/TradesHeroScene';

export type HeroVectorVariant = 'listings' | 'marketplace' | 'regional' | 'trades' | 'profile';

interface HeroVectorSceneProps {
  variant: HeroVectorVariant;
  activeTab?: string;
  onAction?: (action: string, payload?: any) => void;
  title: string;
  description: string;
}

export const HeroVectorScene: React.FC<HeroVectorSceneProps> = ({
  variant,
  activeTab,
  onAction,
  title,
  description,
}) => {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const containerRef = useRef<HTMLDivElement>(null);
  const [pointer, setPointer] = useState<{ x: number; y: number }>({ x: 0.65, y: 0.5 });
  const [profileFocus, setProfileFocus] = useState<'personal' | 'business'>('business');

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const y = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    setPointer({ x, y });
  };

  const handleMouseLeave = () => {
    setPointer({ x: 0.65, y: 0.5 });
  };

  const shiftX = shouldReduceMotion ? 0 : (pointer.x - 0.5) * 10;
  const shiftY = shouldReduceMotion ? 0 : (pointer.y - 0.5) * 8;

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full min-h-[340px] sm:min-h-[380px] lg:min-h-[410px] rounded-3xl bg-[#F4F6F3] dark:bg-[#121412] border border-[#080808]/[0.08] dark:border-white/[0.1] shadow-[0_2px_20px_rgba(8,8,8,0.04)] overflow-hidden flex flex-col justify-between lg:justify-center select-none"
      aria-label={`${title} hero`}
    >
      {/* Full-Hero Edge-to-Edge Technical Grid & Ambient Flow Backdrop */}
      <svg
        className="pointer-events-none absolute inset-0 w-full h-full"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <pattern id={`hero-full-grid-${variant}`} width="28" height="28" patternUnits="userSpaceOnUse">
            <path
              d="M 28 0 L 0 0 0 28"
              fill="none"
              className="stroke-[#080808]/[0.045] dark:stroke-white/[0.045]"
              strokeWidth="0.75"
            />
            <circle cx="0" cy="0" r="1" className="fill-[#387F39]/20 dark:fill-[#A2CA71]/15" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#hero-full-grid-${variant})`} />

        {/* Subtle Ambient Horizontal Infrastructure Lines connecting left to right */}
        <line
          x1="0"
          y1="26%"
          x2="100%"
          y2="26%"
          stroke="#387F39"
          strokeOpacity="0.09"
          strokeWidth="1"
          strokeDasharray="6 6"
        />
        <line
          x1="0"
          y1="74%"
          x2="100%"
          y2="74%"
          stroke="#A2CA71"
          strokeOpacity="0.12"
          strokeWidth="1"
          strokeDasharray="4 8"
        />
      </svg>

      {/* Interactive Cursor Spotlight across Entire Hero */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
        style={{
          background: `radial-gradient(360px circle at ${pointer.x * 100}% ${pointer.y * 100}%, rgba(162, 202, 113, 0.2), transparent 70%)`,
        }}
      />

      {/* Directional Contrast Scrim under Left/Top Typography Zone */}
      <div
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-[#F4F6F3]/95 via-[#F4F6F3]/75 to-transparent dark:from-[#121412]/95 dark:via-[#121412]/75 dark:to-transparent lg:bg-gradient-to-r lg:from-[#F4F6F3] lg:via-[#F4F6F3]/85 lg:to-transparent dark:lg:from-[#121412] dark:lg:via-[#121412]/85 dark:lg:to-transparent lg:w-[50%]"
        aria-hidden="true"
      />

      {/* Header & Body Text Overlay */}
      <div className="relative z-20 p-6 sm:p-8 lg:p-12 lg:max-w-[42%] pointer-events-none">
        <div className="space-y-3 max-w-lg">
          <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-tight leading-[1.12] text-[#080808] dark:text-white text-balance">
            {title}
          </h1>
          <p className="text-sm sm:text-base text-[#3D433E] dark:text-[#B4BBB5] leading-relaxed">
            {description}
          </p>
        </div>
      </div>

      {/* Large Full-Hero Interactive Vector Stage */}
      <div
        className="relative z-10 w-full h-64 sm:h-80 px-3 pb-4 lg:p-4 lg:pb-4 lg:absolute lg:inset-y-0 lg:right-0 lg:w-[66%] xl:w-[64%] lg:h-full flex items-center justify-center transition-transform duration-150 ease-out"
        style={{ transform: `translate3d(${shiftX}px, ${shiftY}px, 0)` }}
      >
        {variant === 'listings' && (
          <ListingsHeroScene
            reducedMotion={shouldReduceMotion}
            activeTab={activeTab}
            onAction={onAction}
          />
        )}

        {variant === 'marketplace' && (
          <MarketplaceHeroScene
            reducedMotion={shouldReduceMotion}
            activeTab={activeTab}
            onAction={onAction}
          />
        )}

        {variant === 'regional' && (
          <RegionalMapHeroScene
            reducedMotion={shouldReduceMotion}
            onAction={onAction}
          />
        )}

        {variant === 'trades' && (
          <TradesHeroScene reducedMotion={shouldReduceMotion} />
        )}

        {variant === 'profile' && (
          <svg
            viewBox="0 0 420 205"
            className="w-full h-full"
            role="img"
            aria-label="Personal and Business profile identity bridge"
          >
            <path
              d="M 118 102 C 165 56, 255 56, 302 102"
              fill="none"
              stroke="#387F39"
              strokeWidth="1.8"
              strokeDasharray="5 4"
            />
            <path
              d="M 118 102 C 165 148, 255 148, 302 102"
              fill="none"
              stroke="#A2CA71"
              strokeWidth="1.8"
            />

            {!shouldReduceMotion && (
              <motion.circle
                cx={118}
                cy={102}
                r="4.5"
                fill="#F4CE14"
                animate={{
                  cx: profileFocus === 'business' ? [118, 210, 302] : [302, 210, 118],
                  cy: profileFocus === 'business' ? [102, 68, 102] : [102, 136, 102],
                }}
                transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
              />
            )}

            <circle cx="210" cy="102" r="18" fill="#080808" stroke="#A2CA71" strokeWidth="1.5" />
            <text x="210" y="106" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#F4CE14">
              SYNC
            </text>

            <g
              className="cursor-pointer"
              onClick={() => {
                setProfileFocus('personal');
                onAction?.('focus_profile', 'personal');
              }}
            >
              <motion.rect
                x="34"
                y="62"
                width="104"
                height="80"
                rx="16"
                fill={profileFocus === 'personal' ? '#A2CA71' : '#FFFFFF'}
                className={profileFocus === 'personal' ? '' : 'dark:fill-[#1B1F1B]'}
                stroke={profileFocus === 'personal' ? '#080808' : '#387F39'}
                strokeWidth="1.8"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              />
              <circle cx="86" cy="90" r="10" fill="#387F39" />
              <text
                x="86"
                y="120"
                textAnchor="middle"
                fontSize="11"
                fontWeight="600"
                className={profileFocus === 'personal' ? 'fill-[#080808]' : 'fill-[#080808] dark:fill-white'}
              >
                Personal
              </text>
            </g>

            <g
              className="cursor-pointer"
              onClick={() => {
                setProfileFocus('business');
                onAction?.('focus_profile', 'business');
              }}
            >
              <motion.rect
                x="282"
                y="62"
                width="104"
                height="80"
                rx="16"
                fill={profileFocus === 'business' ? '#F4CE14' : '#FFFFFF'}
                className={profileFocus === 'business' ? '' : 'dark:fill-[#1B1F1B]'}
                stroke={profileFocus === 'business' ? '#080808' : '#A2CA71'}
                strokeWidth="1.8"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              />
              <rect x="324" y="80" width="20" height="18" rx="4" fill="#080808" />
              <text
                x="334"
                y="120"
                textAnchor="middle"
                fontSize="11"
                fontWeight="600"
                className={profileFocus === 'business' ? 'fill-[#080808]' : 'fill-[#080808] dark:fill-white'}
              >
                Business
              </text>
            </g>
          </svg>
        )}
      </div>
    </section>
  );
};
