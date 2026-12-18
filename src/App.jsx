import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import {
  Play,
  ChevronRight,
  ChevronLeft,
  Volume2,
  VolumeX,
  Sun,
  Moon,
  Download,
  Flag,
  Mail,
  Copy,
  Check,
  ExternalLink,
  Award,
  GraduationCap,
  MapPin,
  Sparkles,
  X,
  Code2,
  Layers,
  Database,
  ShieldCheck,
  Palette,
  Trophy,
  Zap,
  BookOpen,
  Cloud,
  CloudOff,
  ArrowUpRight,
  CheckCircle2,
  Image as ImageIcon,
  ZoomIn,
  RotateCcw,
  Heart,
  Star,
  Skull,
  ArrowUp,
  ChevronDown,
  PartyPopper,
  PawPrint,
} from 'lucide-react';
import {
  PROFILE,
  HERO_CAT_QUOTES,
  MISSIONS,
  STAGES,
  PROJECTS,
  PROJECT_FILTERS,
  PROJECT_SHORT_STATUS,
  SKILL_GROUPS,
  CERTIFICATES,
  BADGE_DEFS,
} from './content';

/* ============================================================================
   FILE 3: HTML / STRUKTUR TAMPILAN BUILTBYL (src/App.jsx)
   ----------------------------------------------------------------------------
   • Isi Konten : src/content.js
   • CSS        : src/index.css
   • HTML/JSX   : File ini (src/App.jsx)
============================================================================ */

/* ============================================================================
   IKON BRAND SVG & KOMPONEN PIXEL ART (KUCING, BATANG KAYU, RUMAH)
============================================================================ */

function GithubIcon({ className = 'w-4 h-4', style }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon({ className = 'w-4 h-4', style }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function PixelCatSVG({ className = 'w-11 h-11', facing = 'right', knockedOut = false }) {
  const transforms = [];
  if (facing === 'left') transforms.push('scaleX(-1)');
  if (knockedOut) transforms.push('rotate(-90deg)');

  return (
    <svg
      viewBox="0 0 14 14"
      shapeRendering="crispEdges"
      className={className}
      style={{
        transform: transforms.length ? transforms.join(' ') : undefined,
        filter: knockedOut ? 'saturate(0.45) brightness(0.92)' : undefined,
      }}
      aria-hidden="true"
    >
      {/* Tail */}
      <rect x="0" y="7" width="2" height="1" fill="#F8FAFC" />
      <rect x="1" y="8" width="2" height="1" fill="#E2E8F0" />
      {/* Ears */}
      <rect x="3" y="1" width="2" height="2" fill="#F8FAFC" />
      <rect x="9" y="1" width="2" height="2" fill="#F8FAFC" />
      <rect x="4" y="2" width="1" height="1" fill="#FF6F91" />
      <rect x="9" y="2" width="1" height="1" fill="#FF6F91" />
      {/* Head */}
      <rect x="3" y="3" width="8" height="4" fill="#FFFFFF" />
      {/* Eyes */}
      {knockedOut ? (
        <>
          <rect x="4" y="4" width="1" height="1" fill="#D6285A" />
          <rect x="5" y="5" width="1" height="1" fill="#D6285A" />
          <rect x="5" y="4" width="1" height="1" fill="#1B1940" />
          <rect x="4" y="5" width="1" height="1" fill="#1B1940" />
          <rect x="9" y="4" width="1" height="1" fill="#D6285A" />
          <rect x="10" y="5" width="1" height="1" fill="#D6285A" />
          <rect x="10" y="4" width="1" height="1" fill="#1B1940" />
          <rect x="9" y="5" width="1" height="1" fill="#1B1940" />
        </>
      ) : (
        <>
          <rect x="5" y="4" width="1" height="1" fill="#1B1940" />
          <rect x="9" y="4" width="1" height="1" fill="#1B1940" />
        </>
      )}
      {/* Nose */}
      <rect x="7" y="5" width="1" height="1" fill="#FF6F91" />
      {/* Scarf / Collar */}
      <rect x="3" y="7" width="8" height="1" fill="#FF6F91" />
      {/* Body Hoodie */}
      <rect x="3" y="8" width="8" height="3" fill="#8FE3E0" />
      <rect x="5" y="8" width="4" height="3" fill="#67D4D0" />
      {/* Paws / Legs */}
      <rect x="4" y="11" width="2" height="2" fill="#FFFFFF" />
      <rect x="8" y="11" width="2" height="2" fill="#FFFFFF" />
    </svg>
  );
}

function PixelLogSVG({ className = 'w-8 h-6' }) {
  return (
    <svg viewBox="0 0 12 9" shapeRendering="crispEdges" className={className} aria-hidden="true">
      {/* Main Bark */}
      <rect x="1" y="2" width="7" height="6" fill="#7C4A21" />
      <rect x="1" y="2" width="7" height="2" fill="#9A6132" />
      <rect x="2" y="5" width="3" height="1" fill="#593213" />
      <rect x="2" y="7" width="6" height="1" fill="#46250D" />
      {/* Cut Wood End Ring */}
      <rect x="8" y="2" width="3" height="6" fill="#DFB27C" />
      <rect x="9" y="3" width="1" height="4" fill="#F2D1A4" />
    </svg>
  );
}

function PixelHouseSVG({ className = 'w-14 h-14' }) {
  return (
    <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className={className} aria-hidden="true">
      {/* Chimney */}
      <rect x="11" y="2" width="2" height="4" fill="#94A3B8" />
      {/* Roof */}
      <rect x="7" y="1" width="2" height="1" fill="#FF6F91" />
      <rect x="5" y="2" width="6" height="1" fill="#FF6F91" />
      <rect x="3" y="3" width="10" height="2" fill="#E14D72" />
      <rect x="1" y="5" width="14" height="2" fill="#C93B60" />
      {/* Walls */}
      <rect x="2" y="7" width="12" height="8" fill="#F4F3FB" />
      <rect x="2" y="7" width="12" height="1" fill="#CFCBEA" />
      {/* Window */}
      <rect x="4" y="9" width="3" height="3" fill="#8FE3E0" />
      <rect x="5" y="9" width="1" height="3" fill="#1A1840" />
      <rect x="4" y="10" width="3" height="1" fill="#1A1840" />
      {/* Door */}
      <rect x="9" y="9" width="3" height="6" fill="#7C4A21" />
      <rect x="11" y="12" width="1" height="1" fill="#FDE047" />
    </svg>
  );
}

/* ============================================================================
   HAND-CRAFTED 16-BIT PIXEL ART SKY ASSETS (crispEdges)
============================================================================ */

function PixelCloudSVG({ variant = 'fluffy', theme = 'dark', className = 'w-32 h-auto' }) {
  const palette =
    theme === 'dark'
      ? {
          top: '#645EB0',
          mid: '#373178',
          low: '#231F58',
          rim: '#8FE3E0',
        }
      : {
          top: '#FFFFFF',
          mid: '#F4F8FF',
          low: '#C7DCFD',
          rim: '#FFFFFF',
        };

  if (variant === 'wide') {
    return (
      <svg
        viewBox="0 0 32 12"
        shapeRendering="crispEdges"
        className={className}
        aria-hidden="true"
      >
        <rect x="8" y="1" width="6" height="1" fill={palette.rim} opacity={theme === 'dark' ? '0.48' : '1'} />
        <rect x="17" y="2" width="5" height="1" fill={palette.rim} opacity={theme === 'dark' ? '0.38' : '1'} />
        <rect x="6" y="2" width="11" height="2" fill={palette.top} />
        <rect x="15" y="3" width="9" height="2" fill={palette.top} />
        <rect x="3" y="4" width="6" height="2" fill={palette.top} />
        <rect x="2" y="5" width="26" height="3" fill={palette.mid} />
        <rect x="0" y="7" width="32" height="2" fill={palette.mid} />
        <rect x="1" y="9" width="30" height="2" fill={palette.low} />
        <rect x="4" y="11" width="24" height="1" fill={palette.low} opacity="0.72" />
      </svg>
    );
  }

  if (variant === 'puff') {
    return (
      <svg
        viewBox="0 0 18 10"
        shapeRendering="crispEdges"
        className={className}
        aria-hidden="true"
      >
        <rect x="6" y="1" width="5" height="1" fill={palette.rim} opacity={theme === 'dark' ? '0.44' : '1'} />
        <rect x="4" y="2" width="9" height="2" fill={palette.top} />
        <rect x="2" y="4" width="14" height="2" fill={palette.mid} />
        <rect x="0" y="6" width="18" height="2" fill={palette.mid} />
        <rect x="2" y="8" width="14" height="2" fill={palette.low} />
      </svg>
    );
  }

  // Default: 'fluffy'
  return (
    <svg
      viewBox="0 0 24 12"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <rect x="8" y="1" width="6" height="1" fill={palette.rim} opacity={theme === 'dark' ? '0.48' : '1'} />
      <rect x="6" y="2" width="10" height="2" fill={palette.top} />
      <rect x="3" y="4" width="16" height="2" fill={palette.top} />
      <rect x="14" y="3" width="5" height="2" fill={palette.top} />
      <rect x="1" y="6" width="22" height="3" fill={palette.mid} />
      <rect x="0" y="7" width="24" height="2" fill={palette.mid} />
      <rect x="2" y="9" width="20" height="2" fill={palette.low} />
      <rect x="5" y="11" width="14" height="1" fill={palette.low} opacity="0.74" />
    </svg>
  );
}

function PixelMoonSVG({ className = 'w-20 h-20' }) {
  return (
    <svg viewBox="0 0 16 16" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="6" y="1" width="5" height="1" fill="#FFF8DC" />
      <rect x="4" y="2" width="5" height="1" fill="#FFF8DC" />
      <rect x="3" y="3" width="4" height="2" fill="#FFF8DC" />
      <rect x="2" y="5" width="4" height="5" fill="#FFF4C2" />
      <rect x="3" y="10" width="4" height="2" fill="#FDE68A" />
      <rect x="4" y="12" width="6" height="2" fill="#FDE68A" />
      <rect x="6" y="14" width="5" height="1" fill="#F5D061" />
      <rect x="10" y="11" width="3" height="2" fill="#FDE68A" />
      <rect x="11" y="10" width="2" height="1" fill="#FFF4C2" />
      <rect x="4" y="6" width="1" height="1" fill="#E6C66A" />
      <rect x="5" y="9" width="1" height="1" fill="#E6C66A" />
      <rect x="7" y="12" width="1" height="1" fill="#D9B44F" />
      <rect x="13" y="3" width="1" height="3" fill="#8FE3E0" />
      <rect x="12" y="4" width="3" height="1" fill="#8FE3E0" />
      <rect x="1" y="2" width="1" height="1" fill="#FF99B1" />
    </svg>
  );
}

function PixelSunSVG({ className = 'w-24 h-24' }) {
  return (
    <svg viewBox="0 0 18 18" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="8" y="0" width="2" height="2" fill="#FDE047" />
      <rect x="8" y="16" width="2" height="2" fill="#FDE047" />
      <rect x="0" y="8" width="2" height="2" fill="#FDE047" />
      <rect x="16" y="8" width="2" height="2" fill="#FDE047" />
      <rect x="2" y="2" width="2" height="2" fill="#FDE047" opacity="0.85" />
      <rect x="14" y="2" width="2" height="2" fill="#FDE047" opacity="0.85" />
      <rect x="2" y="14" width="2" height="2" fill="#FDE047" opacity="0.85" />
      <rect x="14" y="14" width="2" height="2" fill="#FDE047" opacity="0.85" />
      <rect x="6" y="4" width="6" height="1" fill="#FEF08A" />
      <rect x="5" y="5" width="8" height="1" fill="#FDE047" />
      <rect x="4" y="6" width="10" height="6" fill="#FACC15" />
      <rect x="5" y="12" width="8" height="1" fill="#F59E0B" />
      <rect x="6" y="13" width="6" height="1" fill="#F59E0B" />
      <rect x="6" y="6" width="4" height="3" fill="#FEF9C3" />
      <rect x="6" y="9" width="2" height="1" fill="#FEF08A" />
    </svg>
  );
}

function PixelIslandSVG({ theme = 'dark', className = 'w-28 h-auto' }) {
  const c =
    theme === 'dark'
      ? {
          grassTop: '#34D399',
          grassMid: '#10B981',
          dirt: '#4B325E',
          dirtDeep: '#2D1D42',
          trunk: '#6D4532',
          leaf: '#22C55E',
          leafLight: '#8FE3E0',
        }
      : {
          grassTop: '#4ADE80',
          grassMid: '#22C55E',
          dirt: '#B98765',
          dirtDeep: '#8F6044',
          trunk: '#854D27',
          leaf: '#16A34A',
          leafLight: '#86EFAC',
        };

  return (
    <svg viewBox="0 0 28 20" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="7" y="1" width="4" height="2" fill={c.leafLight} />
      <rect x="5" y="3" width="8" height="3" fill={c.leaf} />
      <rect x="6" y="6" width="6" height="2" fill={c.leaf} />
      <rect x="8" y="8" width="2" height="3" fill={c.trunk} />
      <rect x="19" y="9" width="1" height="1" fill="#FF6F91" />
      <rect x="19" y="10" width="1" height="1" fill={c.grassTop} />
      <rect x="3" y="11" width="22" height="2" fill={c.grassTop} />
      <rect x="2" y="12" width="24" height="2" fill={c.grassMid} />
      <rect x="4" y="14" width="20" height="2" fill={c.dirt} />
      <rect x="7" y="16" width="14" height="2" fill={c.dirtDeep} />
      <rect x="10" y="18" width="8" height="1" fill={c.dirtDeep} />
      <rect x="13" y="19" width="2" height="1" fill={c.dirtDeep} opacity="0.7" />
    </svg>
  );
}

function PixelBirdSVG({ className = 'w-5 h-3', color = '#4F679E' }) {
  return (
    <svg viewBox="0 0 7 4" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="0" y="1" width="2" height="1" fill={color} />
      <rect x="2" y="2" width="1" height="1" fill={color} />
      <rect x="3" y="3" width="1" height="1" fill={color} />
      <rect x="4" y="2" width="1" height="1" fill={color} />
      <rect x="5" y="1" width="2" height="1" fill={color} />
    </svg>
  );
}

/* ============================================================================
   DETERMINISTIC STARFIELD & 3-TIER PARALLAX CLOUD LAYOUTS
============================================================================ */

const DARK_STARS = [
  { id: 's1', x: 6, y: 8, kind: 'cross', color: '#FFF8E7', dur: 5.4, delay: -1.1 },
  { id: 's2', x: 14, y: 20, kind: 'dot', color: '#8FE3E0', dur: 6.2, delay: -3.4 },
  { id: 's3', x: 21, y: 11, kind: 'dot', color: '#FFFFFF', dur: 4.8, delay: -2.0 },
  { id: 's4', x: 29, y: 6, kind: 'cross', color: '#FFB3C6', dur: 7.2, delay: -4.2 },
  { id: 's5', x: 35, y: 24, kind: 'dot', color: '#ECEAF8', dur: 5.6, delay: -0.7 },
  { id: 's6', x: 43, y: 14, kind: 'dot', color: '#8FE3E0', dur: 6.8, delay: -5.1 },
  { id: 's7', x: 51, y: 7, kind: 'cross', color: '#FFF8E7', dur: 5.9, delay: -2.6 },
  { id: 's8', x: 58, y: 19, kind: 'dot', color: '#FFFFFF', dur: 7.6, delay: -3.8 },
  { id: 's9', x: 64, y: 10, kind: 'dot', color: '#FFB3C6', dur: 5.1, delay: -1.5 },
  { id: 's10', x: 72, y: 23, kind: 'cross', color: '#8FE3E0', dur: 6.4, delay: -4.9 },
  { id: 's11', x: 81, y: 14, kind: 'dot', color: '#FFFFFF', dur: 4.9, delay: -0.4 },
  { id: 's12', x: 93, y: 18, kind: 'cross', color: '#FFF8E7', dur: 6.7, delay: -3.2 },
  { id: 's13', x: 9, y: 36, kind: 'dot', color: '#ECEAF8', dur: 7.4, delay: -2.1 },
  { id: 's14', x: 25, y: 41, kind: 'dot', color: '#8FE3E0', dur: 5.8, delay: -4.4 },
  { id: 's15', x: 47, y: 33, kind: 'dot', color: '#FFFFFF', dur: 8.1, delay: -1.8 },
  { id: 's16', x: 69, y: 38, kind: 'dot', color: '#FFB3C6', dur: 6.3, delay: -5.6 },
  { id: 's17', x: 87, y: 32, kind: 'dot', color: '#FFF8E7', dur: 5.2, delay: -2.9 },
  { id: 's18', x: 16, y: 54, kind: 'dot', color: '#ECEAF8', dur: 6.9, delay: -0.9 },
  { id: 's19', x: 78, y: 52, kind: 'dot', color: '#8FE3E0', dur: 7.5, delay: -4.0 },
  { id: 's20', x: 94, y: 46, kind: 'dot', color: '#FFFFFF', dur: 5.5, delay: -1.3 },
];

const FAR_CLOUDS = [
  { id: 'fc1', variant: 'puff', top: '12%', staticX: '10%', dur: 88, delay: -12, width: 'w-24 sm:w-28' },
  { id: 'fc2', variant: 'wide', top: '26%', staticX: '54%', dur: 102, delay: -48, width: 'w-28 sm:w-36' },
  { id: 'fc3', variant: 'fluffy', top: '44%', staticX: '78%', dur: 94, delay: -72, width: 'w-24 sm:w-32' },
  { id: 'fc4', variant: 'puff', top: '62%', staticX: '24%', dur: 84, delay: -28, width: 'w-20 sm:w-28' },
];

const MID_CLOUDS = [
  { id: 'mc1', variant: 'fluffy', top: '17%', staticX: '16%', dur: 58, delay: -8, width: 'w-32 sm:w-44' },
  { id: 'mc2', variant: 'wide', top: '35%', staticX: '66%', dur: 66, delay: -34, width: 'w-40 sm:w-52' },
  { id: 'mc3', variant: 'puff', top: '57%', staticX: '8%', dur: 52, delay: -19, width: 'w-28 sm:w-36' },
  { id: 'mc4', variant: 'fluffy', top: '73%', staticX: '74%', dur: 62, delay: -46, width: 'w-36 sm:w-48' },
];

const NEAR_CLOUDS = [
  { id: 'nc1', variant: 'wide', top: '8%', staticX: '4%', dur: 38, delay: -15, width: 'w-44 sm:w-60' },
  { id: 'nc2', variant: 'fluffy', top: '69%', staticX: '72%', dur: 44, delay: -29, width: 'w-48 sm:w-64' },
  { id: 'nc3', variant: 'wide', top: '82%', staticX: '14%', dur: 35, delay: -4, width: 'w-52 sm:w-72' },
];

/* ============================================================================
   MAIN COMPONENT: LIVING PIXEL SKY & PARALLAX CLOUDS
============================================================================ */

function LivingPixelSky({ theme = 'dark', paused = false }) {
  const isDark = theme === 'dark';

  return (
    <div
      className="living-pixel-sky fixed inset-0 z-0 overflow-hidden pointer-events-none select-none"
      data-sky-paused={paused ? 'true' : 'false'}
      aria-hidden="true"
    >
      {/* 1. Multi-stop Atmospheric Sky Gradient */}
      <div
        className="absolute inset-0 transition-colors duration-500"
        style={{
          background: isDark
            ? 'linear-gradient(180deg, #06061A 0%, #101038 30%, #1F1854 64%, #341B5E 86%, #452068 100%)'
            : 'linear-gradient(180deg, #98D6FF 0%, #C5E8FF 34%, #E3EAFF 68%, #F6F1FF 100%)',
        }}
      />

      {/* 2. Atmospheric Horizon Glow & Pointer Lantern */}
      <div
        className="absolute inset-0"
        style={{
          background: isDark
            ? `radial-gradient(560px circle at var(--mx, 50%) var(--my, 24%), color-mix(in srgb, var(--b) 16%, transparent), transparent 64%),
               radial-gradient(60% 38% at 84% 12%, rgba(56, 242, 230, 0.22), transparent 70%),
               radial-gradient(48% 34% at 14% 18%, rgba(168, 85, 247, 0.18), transparent 72%),
               radial-gradient(78% 44% at 50% 100%, rgba(255, 77, 141, 0.24), transparent 72%)`
            : `radial-gradient(540px circle at var(--mx, 50%) var(--my, 24%), rgba(255, 255, 255, 0.45), transparent 64%),
               radial-gradient(46% 36% at 86% 12%, rgba(253, 224, 71, 0.34), transparent 70%),
               radial-gradient(78% 36% at 50% 100%, rgba(255, 111, 145, 0.12), transparent 72%)`,
        }}
      />

      {/* 3. Pixel Starfield + Shooting Stars (Dark) OR Gliding Pixel Birds (Light) */}
      {isDark ? (
        <div className="sky-layer sky-parallax-far absolute inset-0" style={{ '--px-mult': '-6px', '--py-mult': '-4px' }}>
          {DARK_STARS.map((star) => (
            <span
              key={star.id}
              className="sky-star-twinkle absolute"
              style={{
                left: `${star.x}%`,
                top: `${star.y}%`,
                '--twinkle-dur': `${star.dur}s`,
                '--twinkle-delay': `${star.delay}s`,
              }}
            >
              {star.kind === 'cross' ? (
                <svg viewBox="0 0 5 5" shapeRendering="crispEdges" className="w-2.5 h-2.5">
                  <rect x="2" y="0" width="1" height="5" fill={star.color} />
                  <rect x="0" y="2" width="5" height="1" fill={star.color} />
                </svg>
              ) : (
                <span
                  className="block w-[3px] h-[3px]"
                  style={{ background: star.color, boxShadow: `0 0 6px ${star.color}` }}
                />
              )}
            </span>
          ))}

          {/* Occasional Pixel Shooting Stars */}
          <div className="sky-shooting-star sky-shooting-star-1" />
          <div className="sky-shooting-star sky-shooting-star-2" />
        </div>
      ) : (
        <div className="sky-layer sky-parallax-far absolute inset-0" style={{ '--px-mult': '-6px', '--py-mult': '-4px' }}>
          <div
            className="sky-cloud-drift absolute top-[21%] opacity-55"
            style={{ '--static-x': '24%', '--drift-dur': '48s', '--drift-delay': '-10s' }}
          >
            <div className="flex items-center gap-3">
              <PixelBirdSVG className="w-5 h-3" color="#3B5B9D" />
              <PixelBirdSVG className="w-4 h-2.5 translate-y-2" color="#5274B8" />
            </div>
          </div>
          <div
            className="sky-cloud-drift absolute top-[33%] opacity-40"
            style={{ '--static-x': '68%', '--drift-dur': '64s', '--drift-delay': '-38s' }}
          >
            <PixelBirdSVG className="w-4 h-2.5" color="#4C67A8" />
          </div>
        </div>
      )}

      {/* 4. Celestial Anchor: Pixel Crescent Moon (Dark) or Pixel Sun (Light) */}
      <div
        className="sky-layer sky-celestial-parallax absolute top-[7.5%] right-[5%] sm:right-[9%]"
        style={{ '--px-mult': '-10px', '--py-mult': '-8px' }}
      >
        <div className="sky-celestial-bob relative flex items-center justify-center">
          <div
            className="absolute inset-[-20px] rounded-full blur-2xl"
            style={{
              background: isDark
                ? 'radial-gradient(circle, rgba(254, 240, 138, 0.22) 0%, rgba(143, 227, 224, 0.08) 55%, transparent 75%)'
                : 'radial-gradient(circle, rgba(253, 224, 71, 0.55) 0%, rgba(254, 249, 195, 0.24) 55%, transparent 78%)',
            }}
          />
          {isDark ? (
            <PixelMoonSVG className="w-16 h-16 sm:w-24 sm:h-24 relative" />
          ) : (
            <PixelSunSVG className="w-20 h-20 sm:w-28 sm:h-28 relative" />
          )}
        </div>
      </div>

      {/* 5. Parallax Cloud Band 1 — Far Horizon Clouds */}
      <div
        className="sky-layer sky-parallax-far absolute inset-0"
        style={{
          opacity: isDark ? 0.36 : 0.65,
          '--px-mult': '-8px',
          '--py-mult': '-5px',
        }}
      >
        {FAR_CLOUDS.map((cloud) => (
          <div
            key={cloud.id}
            className="sky-cloud-drift absolute"
            style={{
              top: cloud.top,
              '--static-x': cloud.staticX,
              '--drift-dur': `${cloud.dur}s`,
              '--drift-delay': `${cloud.delay}s`,
            }}
          >
            <PixelCloudSVG variant={cloud.variant} theme={theme} className={cloud.width} />
          </div>
        ))}
      </div>

      {/* 6. Parallax Cloud Band 2 — Mid-Altitude Clouds */}
      <div
        className="sky-layer sky-parallax-mid absolute inset-0"
        style={{
          opacity: isDark ? 0.58 : 0.85,
          '--px-mult': '-18px',
          '--py-mult': '-11px',
        }}
      >
        {MID_CLOUDS.map((cloud) => (
          <div
            key={cloud.id}
            className="sky-cloud-drift absolute"
            style={{
              top: cloud.top,
              '--static-x': cloud.staticX,
              '--drift-dur': `${cloud.dur}s`,
              '--drift-delay': `${cloud.delay}s`,
            }}
          >
            <PixelCloudSVG variant={cloud.variant} theme={theme} className={cloud.width} />
          </div>
        ))}
      </div>

      {/* 7. Floating Pixel Sky Islands on Wide Viewports */}
      <div
        className="sky-layer sky-parallax-mid hidden xl:block absolute left-[2.8%] top-[55%]"
        style={{
          opacity: isDark ? 0.55 : 0.74,
          '--px-mult': '-14px',
          '--py-mult': '-9px',
        }}
      >
        <div className="sky-island-float">
          <PixelIslandSVG theme={theme} className="w-24 h-auto" />
        </div>
      </div>

      <div
        className="sky-layer sky-parallax-mid hidden xl:block absolute right-[3%] top-[43%]"
        style={{
          opacity: isDark ? 0.46 : 0.66,
          '--px-mult': '-20px',
          '--py-mult': '-12px',
        }}
      >
        <div className="sky-island-float" style={{ animationDelay: '-2.6s' }}>
          <PixelIslandSVG theme={theme} className="w-20 h-auto scale-x-[-1]" />
        </div>
      </div>

      {/* 8. Parallax Cloud Band 3 — Foreground Framing Clouds */}
      <div
        className="sky-layer sky-parallax-near absolute inset-0"
        style={{
          opacity: isDark ? 0.76 : 0.94,
          '--px-mult': '-28px',
          '--py-mult': '-16px',
        }}
      >
        {NEAR_CLOUDS.map((cloud) => (
          <div
            key={cloud.id}
            className="sky-cloud-drift absolute"
            style={{
              top: cloud.top,
              '--static-x': cloud.staticX,
              '--drift-dur': `${cloud.dur}s`,
              '--drift-delay': `${cloud.delay}s`,
            }}
          >
            <PixelCloudSVG variant={cloud.variant} theme={theme} className={cloud.width} />
          </div>
        ))}
      </div>

      {/* 9. Distant Stepped Pixel Hills Horizon Silhouette */}
      <div
        className="sky-layer sky-horizon-parallax absolute inset-x-0 bottom-0 h-28 sm:h-36"
        style={{ '--px-mult': '-6px', '--py-mult': '0px' }}
      >
        <svg
          viewBox="0 0 160 28"
          preserveAspectRatio="none"
          shapeRendering="crispEdges"
          className="w-full h-full block"
        >
          <path
            d="M0 28 V20 H8 V17 H16 V14 H26 V16 H34 V19 H48 V15 H58 V11 H70 V14 H78 V18 H94 V14 H104 V10 H116 V13 H126 V17 H140 V14 H150 V16 H160 V28 Z"
            fill={isDark ? '#17143D' : '#C9D8FB'}
            opacity={isDark ? '0.8' : '0.68'}
          />
          <path
            d="M0 28 V23 H12 V20 H24 V22 H38 V19 H52 V21 H68 V24 H84 V20 H98 V18 H114 V21 H130 V23 H144 V19 H160 V28 Z"
            fill={isDark ? '#100E2B' : '#DFDAF8'}
            opacity={isDark ? '0.94' : '0.88'}
          />
          <rect x="12" y="20" width="12" height="1" fill={isDark ? '#322C6E' : '#FFFFFF'} opacity="0.55" />
          <rect x="38" y="19" width="14" height="1" fill={isDark ? '#322C6E' : '#FFFFFF'} opacity="0.55" />
          <rect x="98" y="18" width="16" height="1" fill={isDark ? '#322C6E' : '#FFFFFF'} opacity="0.55" />
          <rect x="144" y="19" width="16" height="1" fill={isDark ? '#322C6E' : '#FFFFFF'} opacity="0.55" />
          {isDark && (
            <>
              <rect x="20" y="23" width="1" height="1" fill="#8FE3E0" opacity="0.6" />
              <rect x="44" y="22" width="1" height="1" fill="#FF6F91" opacity="0.65" />
              <rect x="105" y="21" width="1" height="1" fill="#FDE047" opacity="0.7" />
              <rect x="108" y="22" width="1" height="1" fill="#8FE3E0" opacity="0.55" />
              <rect x="150" y="23" width="1" height="1" fill="#FF6F91" opacity="0.6" />
            </>
          )}
        </svg>
      </div>
    </div>
  );
}

const SKILL_ICON_MAP = {
  code: Code2,
  database: Database,
  layers: Layers,
  shield: ShieldCheck,
  palette: Palette,
};

/* ============================================================================
   STAGE 01: TENTANG (PROFIL & AKADEMIK)
============================================================================ */

function TentangSection() {
  return (
    <div className="space-y-5">
      {/* Compact Identity Highlight Banner */}
      <div
        className="rounded-2xl p-4 sm:p-5 border flex flex-col sm:flex-row items-start sm:items-center gap-4"
        style={{
          borderColor: 'color-mix(in srgb, var(--b) 40%, var(--line))',
          background: 'color-mix(in srgb, var(--bg) 72%, transparent)',
        }}
      >
        <div
          className="relative w-24 sm:w-28 aspect-[3/4] rounded-2xl border flex items-center justify-center shrink-0 overflow-hidden shadow-sm"
          style={{
            borderColor: 'color-mix(in srgb, var(--b) 25%, var(--line))',
            background: 'color-mix(in srgb, var(--bg2) 60%, transparent)',
          }}
        >
          {PROFILE.photo ? (
            <>
              <img
                src={PROFILE.photo}
                alt={`Foto ${PROFILE.name}`}
                decoding="async"
                className="w-full h-full object-cover object-top block"
                style={{ imageRendering: 'auto' }}
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-2xl"
                style={{
                  boxShadow: 'inset 0 0 14px color-mix(in srgb, var(--bg) 35%, transparent)',
                  background: 'linear-gradient(to top, color-mix(in srgb, var(--bg) 28%, transparent) 0%, transparent 28%)',
                }}
              />
            </>
          ) : (
            <PixelCatSVG className="w-12 h-12" />
          )}
        </div>
        <div className="space-y-1.5 flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="px-font text-xl sm:text-2xl font-bold leading-tight">{PROFILE.name}</h3>
            <span
              className="px-font text-[11px] px-2.5 py-0.5 rounded-full font-bold border"
              style={{
                borderColor: 'var(--a)',
                background: 'color-mix(in srgb, var(--a) 14%, transparent)',
                color: 'var(--a)',
              }}
            >
              IPK {PROFILE.gpa}
            </span>
          </div>
          <p className="text-sm font-medium" style={{ color: 'var(--b)' }}>
            {PROFILE.role}
          </p>
          <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--mute)' }}>
            {PROFILE.summary}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        <div
          className="tilt-card rounded-xl p-4 sm:p-5 border space-y-2.5"
          style={{
            borderColor: 'var(--line)',
            background: 'color-mix(in srgb, var(--bg) 68%, transparent)',
          }}
        >
          <div className="flex items-center gap-2.5">
            <span
              className="w-8 h-8 rounded-lg border flex items-center justify-center shrink-0"
              style={{
                borderColor: 'color-mix(in srgb, var(--b) 50%, var(--line))',
                background: 'color-mix(in srgb, var(--b) 12%, var(--bg2))',
                color: 'var(--b)',
              }}
            >
              <GraduationCap className="w-4 h-4" />
            </span>
            <span
              className="px-font text-xs uppercase tracking-wider font-bold"
              style={{ color: 'var(--b)' }}
            >
              Pendidikan Saat Ini
            </span>
          </div>
          <div className="font-semibold text-base sm:text-lg leading-snug">{PROFILE.university}</div>
          <div className="text-xs sm:text-sm" style={{ color: 'var(--mute)' }}>
            {PROFILE.major} ({PROFILE.period}) · IPK{' '}
            <strong style={{ color: 'var(--ink)' }}>{PROFILE.gpa}</strong>
          </div>
        </div>

        <div
          className="tilt-card rounded-xl p-4 sm:p-5 border space-y-2.5"
          style={{
            borderColor: 'var(--line)',
            background: 'color-mix(in srgb, var(--bg) 68%, transparent)',
          }}
        >
          <div className="flex items-center gap-2.5">
            <span
              className="w-8 h-8 rounded-lg border flex items-center justify-center shrink-0"
              style={{
                borderColor: 'color-mix(in srgb, var(--a) 50%, var(--line))',
                background: 'color-mix(in srgb, var(--a) 12%, var(--bg2))',
                color: 'var(--a)',
              }}
            >
              <MapPin className="w-4 h-4" />
            </span>
            <span
              className="px-font text-xs uppercase tracking-wider font-bold"
              style={{ color: 'var(--a)' }}
            >
              Domisili &amp; Kesiapan Karier
            </span>
          </div>
          <div className="font-semibold text-base sm:text-lg leading-snug">{PROFILE.location}</div>
          <div className="text-xs sm:text-sm" style={{ color: 'var(--mute)' }}>
            Siap berkontribusi pada pengembangan &amp; analisis sistem, pengolahan data, maupun
            digitalisasi proses.
          </div>
        </div>
      </div>

      <div className="space-y-2.5">
        <div
          className="px-font text-[11px] uppercase tracking-wider font-bold"
          style={{ color: 'var(--mute)' }}
        >
          Mata Kuliah Inti Relevan
        </div>
        <div className="flex flex-wrap gap-2">
          {PROFILE.courses.map((course) => (
            <span
              key={course}
              className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border"
              style={{
                borderColor: 'color-mix(in srgb, var(--b) 55%, var(--line))',
                color: 'var(--b)',
                background: 'color-mix(in srgb, var(--b) 10%, transparent)',
              }}
            >
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              <span>{course}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   STAGE 02: PROYEK (INTERACTIVE 3D PROJECT LOADOUT + PROJECT RADAR)
============================================================================ */

function ProyekSection({
  missionId,
  fastMode,
  activeMissionTitle,
  sortedProjects,
  selectedProjectObj,
  setSelectedProjectId,
  hoveredProjectId,
  setHoveredProjectId,
  projectCardTilt,
  setProjectCardTilt,
  projectFilter,
  setProjectFilter,
  selectedSkill,
  setSelectedSkill,
  openProjectModal,
  playSfx,
}) {
  const selectedOrigIdx = selectedProjectObj
    ? PROJECTS.findIndex((p) => p.id === selectedProjectObj.id) + 1
    : 0;
  const selectedShortStatus = selectedProjectObj
    ? PROJECT_SHORT_STATUS[selectedProjectObj.id] || 'Selesai'
    : '';
  const selectedMatchesClass = Boolean(
    selectedProjectObj && missionId !== 'all' && selectedProjectObj.categories.includes(missionId)
  );

  return (
    <div className="space-y-5">
      {/* Live Selected Project Tactical Briefing Card (muncul hanya setelah proyek dipilih) */}
      {selectedProjectObj && (
        <div
          key={selectedProjectObj.id}
          className="screen-fade rounded-2xl p-4 sm:p-5 border space-y-3.5 transition-colors"
          style={{
            borderColor: 'color-mix(in srgb, var(--a) 45%, var(--line))',
            background: 'color-mix(in srgb, var(--bg) 74%, transparent)',
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div
              className="px-font text-[11px] sm:text-xs tracking-wider uppercase flex items-center gap-2"
              style={{ color: 'var(--b)' }}
            >
              <span className="w-2 h-2 rounded-full bg-[#8FE3E0] animate-pulse" />
              <span>PROJECT RADAR // TARGET INSPEKSI AKTIF</span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {selectedMatchesClass && (
                <span
                  className="px-font text-[10px] px-2.5 py-0.5 rounded-full font-bold inline-flex items-center gap-1"
                  style={{
                    background: 'color-mix(in srgb, var(--a) 18%, transparent)',
                    color: 'var(--a)',
                    border: '1px solid color-mix(in srgb, var(--a) 45%, transparent)',
                  }}
                >
                  <Star className="w-2.5 h-2.5 fill-current shrink-0" />
                  <span>COCOK PERAN</span>
                </span>
              )}
              <span
                className="px-font text-[11px] px-2.5 py-0.5 rounded-md border"
                style={{ borderColor: 'var(--b)', color: 'var(--b)', background: 'var(--bg2)' }}
              >
                #0{selectedOrigIdx} · {selectedShortStatus}
              </span>
              <button
                type="button"
                onClick={() => {
                  playSfx('chime');
                  setSelectedProjectId(null);
                }}
                className="p-1 rounded-md border transition-colors hover:border-[var(--a)]"
                style={{ borderColor: 'var(--line)', background: 'var(--bg2)', color: 'var(--mute)' }}
                aria-label="Tutup panel proyek terpilih"
                title="Kosongkan pilihan proyek"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div
              className="w-16 h-16 sm:w-18 sm:h-18 rounded-2xl border-2 flex items-center justify-center text-3xl shrink-0"
              style={{
                borderColor: 'var(--a)',
                background: 'color-mix(in srgb, var(--a) 14%, var(--bg2))',
              }}
              aria-hidden="true"
            >
              {selectedProjectObj.emoji}
            </div>

            <div className="space-y-1.5 flex-1 min-w-0">
              <h3 className="px-font text-xl sm:text-2xl font-bold leading-tight">
                {selectedProjectObj.title}
              </h3>
              <div className="text-xs sm:text-sm font-medium" style={{ color: 'var(--b)' }}>
                {selectedProjectObj.role}{' '}
                <span style={{ color: 'var(--mute)' }}>· {selectedProjectObj.type}</span>
              </div>
              <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--mute)' }}>
                {selectedProjectObj.situation}
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-1.5">
                <button
                  type="button"
                  onClick={() => openProjectModal(selectedProjectObj, 'analyst')}
                  className="ghost !py-1.5 !px-3 text-xs font-semibold inline-flex items-center gap-1.5"
                  style={{ borderColor: 'var(--b)', color: 'var(--b)' }}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Sudut Analyst</span>
                </button>
                <button
                  type="button"
                  onClick={() => openProjectModal(selectedProjectObj, 'engineer')}
                  className="ghost !py-1.5 !px-3 text-xs font-semibold inline-flex items-center gap-1.5"
                  style={{ borderColor: 'var(--a)', color: 'var(--a)' }}
                >
                  <Code2 className="w-3.5 h-3.5" />
                  <span>Sudut Engineer</span>
                </button>
                {(selectedProjectObj.deliverables?.liveUrl || selectedProjectObj.deliverables?.repoUrl) && (
                  <button
                    type="button"
                    onClick={() => openProjectModal(selectedProjectObj, 'demo')}
                    className="ghost !py-1.5 !px-3 text-xs font-semibold inline-flex items-center gap-1.5"
                    style={{
                      borderColor: 'color-mix(in srgb, #FDE047 65%, var(--line))',
                      color: '#F59E0B',
                    }}
                  >
                    <Zap className="w-3.5 h-3.5" />
                    <span>Uji Fitur</span>
                  </button>
                )}
                {(selectedProjectObj.deliverables?.gallery?.length || 0) > 0 && (
                  <button
                    type="button"
                    onClick={() => openProjectModal(selectedProjectObj, 'gallery')}
                    className="ghost !py-1.5 !px-3 text-xs font-semibold inline-flex items-center gap-1.5"
                  >
                    <ImageIcon className="w-3.5 h-3.5" style={{ color: 'var(--b)' }} />
                    <span>Lampiran</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Header Daftar Proyek & Filter */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <div className="px-font text-xs uppercase tracking-wider" style={{ color: 'var(--a)' }}>
              DAFTAR PROYEK ({sortedProjects.length})
            </div>
            <h3 className="px-font text-xl sm:text-2xl font-bold">Pilih Proyek untuk Dibedah</h3>
          </div>
          <div
            className="text-xs px-3 py-1.5 rounded-lg border inline-flex items-center gap-1.5"
            style={{
              borderColor: 'color-mix(in srgb, var(--b) 45%, var(--line))',
              background: 'color-mix(in srgb, var(--b) 10%, var(--bg2))',
              color: 'var(--ink)',
            }}
          >
            <Zap className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--b)' }} />
            <span>
              Klik <strong style={{ color: 'var(--b)' }}>Bedah Studi Kasus</strong> untuk melihat
              detail analisis, teknis &amp; lampiran.
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2.5">
          {!fastMode && missionId !== 'all' ? (
            <div
              className="text-xs font-medium px-3 py-1.5 rounded-full border inline-flex items-center gap-1.5"
              style={{
                borderColor: 'color-mix(in srgb, var(--b) 55%, var(--line))',
                background: 'color-mix(in srgb, var(--b) 12%, var(--bg2))',
                color: 'var(--b)',
              }}
            >
              <Star className="w-3.5 h-3.5 fill-current shrink-0" />
              <span>
                Klasifikasi Peran: <strong>{activeMissionTitle}</strong> ({sortedProjects.length}{' '}
                proyek)
              </span>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              {PROJECT_FILTERS.map((f) => {
                const isOn = projectFilter === f.id;
                const count =
                  f.id === 'all'
                    ? PROJECTS.length
                    : PROJECTS.filter((p) => p.categories.includes(f.id)).length;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => {
                      playSfx('chime');
                      setProjectFilter(f.id);
                    }}
                    className="text-xs font-medium px-3 py-1.5 rounded-full border transition-all inline-flex items-center gap-1.5 active:scale-95"
                    style={{
                      borderColor: isOn ? 'var(--b)' : 'var(--line)',
                      background: isOn
                        ? 'color-mix(in srgb, var(--b) 18%, var(--bg2))'
                        : 'color-mix(in srgb, var(--bg) 72%, transparent)',
                      color: isOn ? 'var(--b)' : 'var(--mute)',
                    }}
                  >
                    <span>{f.label}</span>
                    <span className="px-font text-[10px] opacity-80">({count})</span>
                  </button>
                );
              })}
            </div>
          )}

          {selectedSkill && (
            <button
              type="button"
              onClick={() => setSelectedSkill(null)}
              className="text-xs font-semibold px-3 py-1 rounded-full border transition-colors inline-flex items-center gap-1.5"
              style={{
                borderColor: 'var(--a)',
                background: 'color-mix(in srgb, var(--a) 14%, transparent)',
                color: 'var(--a)',
              }}
            >
              <span>Sorotan skill: {selectedSkill}</span>
              <X className="w-3.5 h-3.5 shrink-0" />
            </button>
          )}
        </div>
      </div>

      {/* Interactive 3D Tilt RPG Project Loadout Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {sortedProjects.map((proj) => {
          const selected = selectedProjectObj?.id === proj.id;
          const isHovered = hoveredProjectId === proj.id;
          const activeTilt = projectCardTilt.id === proj.id ? projectCardTilt : null;
          const isMissionFit = missionId !== 'all' && proj.categories.includes(missionId);
          const isSkillFit =
            selectedSkill &&
            proj.stack.some((s) =>
              s.toLowerCase().includes(selectedSkill.toLowerCase().split(' ')[0])
            );
          const isDimmed = !selected && Boolean(selectedSkill && !isSkillFit);
          const shortStatus = PROJECT_SHORT_STATUS[proj.id] || 'Selesai';

          const handleProjectMouseMove = (e) => {
            if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
            const rect = e.currentTarget.getBoundingClientRect();
            const px = (e.clientX - rect.left) / rect.width;
            const py = (e.clientY - rect.top) / rect.height;
            setProjectCardTilt({
              id: proj.id,
              rx: (0.5 - py) * 7,
              ry: (px - 0.5) * 7,
              gx: Math.round(px * 100),
              gy: Math.round(py * 100),
            });
          };

          const handleProjectMouseLeave = () => {
            setHoveredProjectId(null);
            setProjectCardTilt({ id: null, rx: 0, ry: 0, gx: 50, gy: 50 });
          };

          return (
            <article
              key={proj.id}
              onClick={() => {
                if (!selected) {
                  playSfx('chime');
                  setSelectedProjectId(proj.id);
                }
              }}
              onDoubleClick={() => openProjectModal(proj)}
              onMouseEnter={() => setHoveredProjectId(proj.id)}
              onMouseMove={handleProjectMouseMove}
              onMouseLeave={handleProjectMouseLeave}
              className={`class-loadout-card panel-box p-4 sm:p-5 text-left cursor-pointer flex flex-col justify-between gap-3.5 ${
                selected ? 'is-selected' : ''
              } ${isDimmed ? 'opacity-65 hover:opacity-100' : ''}`}
              style={{
                '--cgx': `${activeTilt ? activeTilt.gx : 50}%`,
                '--cgy': `${activeTilt ? activeTilt.gy : 50}%`,
                '--glow-c': selected || isSkillFit ? 'var(--a)' : 'var(--b)',
                borderColor: selected
                  ? 'var(--a)'
                  : isSkillFit
                  ? 'var(--a)'
                  : isHovered || isMissionFit
                  ? 'var(--b)'
                  : 'var(--line)',
                transform: activeTilt
                  ? `perspective(900px) rotateX(${activeTilt.rx}deg) rotateY(${activeTilt.ry}deg) translateY(-3px)`
                  : selected
                  ? 'translateY(-2px)'
                  : 'none',
                boxShadow: selected
                  ? '0 0 0 2px color-mix(in srgb, var(--a) 38%, transparent), 0 16px 32px -14px color-mix(in srgb, var(--a) 45%, transparent)'
                  : isHovered
                  ? '0 14px 28px -14px color-mix(in srgb, var(--b) 40%, transparent)'
                  : undefined,
              }}
            >
              {/* Active Corner HUD Brackets */}
              {(selected || isHovered) && (
                <>
                  <span
                    className="pointer-events-none absolute top-2 left-2 w-2.5 h-2.5 border-t-2 border-l-2 rounded-tl-xs"
                    style={{ borderColor: selected ? 'var(--a)' : 'var(--b)' }}
                  />
                  <span
                    className="pointer-events-none absolute top-2 right-2 w-2.5 h-2.5 border-t-2 border-r-2 rounded-tr-xs"
                    style={{ borderColor: selected ? 'var(--a)' : 'var(--b)' }}
                  />
                  <span
                    className="pointer-events-none absolute bottom-2 left-2 w-2.5 h-2.5 border-b-2 border-l-2 rounded-bl-xs"
                    style={{ borderColor: selected ? 'var(--a)' : 'var(--b)' }}
                  />
                  <span
                    className="pointer-events-none absolute bottom-2 right-2 w-2.5 h-2.5 border-b-2 border-r-2 rounded-br-xs"
                    style={{ borderColor: selected ? 'var(--a)' : 'var(--b)' }}
                  />
                </>
              )}

              <div className="space-y-3 relative z-10 w-full">
                <div className="flex items-start justify-between gap-2.5">
                  <div className="flex items-start gap-3 min-w-0">
                    <span
                      className={`w-10 h-10 rounded-xl border flex items-center justify-center text-lg shrink-0 transition-transform duration-300 ${
                        selected || isHovered ? 'scale-105' : ''
                      }`}
                      style={{
                        borderColor: selected ? 'var(--a)' : 'var(--line)',
                        background: selected
                          ? 'color-mix(in srgb, var(--a) 18%, var(--bg))'
                          : 'var(--bg)',
                      }}
                    >
                      {proj.emoji}
                    </span>
                    <div className="min-w-0">
                      <div className="px-font text-base sm:text-lg font-bold leading-snug">
                        {proj.title}
                      </div>
                      <div className="text-xs font-medium mt-0.5" style={{ color: 'var(--b)' }}>
                        {proj.role}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {selected ? (
                      <span
                        className="px-font text-[10px] px-2.5 py-0.5 rounded-full font-bold flex items-center gap-1"
                        style={{ background: 'var(--a)', color: '#FFFFFF' }}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                        <span>TERPILIH</span>
                      </span>
                    ) : (
                      <span
                        className="px-font text-[10px] px-2 py-0.5 rounded-md border whitespace-nowrap"
                        style={{
                          borderColor: 'var(--line)',
                          color: 'var(--mute)',
                          background: 'var(--bg)',
                        }}
                      >
                        {shortStatus}
                      </span>
                    )}
                  </div>
                </div>

                {isSkillFit && (
                  <div>
                    <span
                      className="px-font text-[10px] px-2 py-0.5 rounded-full font-bold inline-flex items-center gap-1"
                      style={{
                        background: 'color-mix(in srgb, var(--b) 16%, transparent)',
                        color: 'var(--b)',
                        border: '1px solid color-mix(in srgb, var(--b) 42%, transparent)',
                      }}
                    >
                      <Star className="w-2.5 h-2.5 fill-current shrink-0" />
                      <span>COCOK SKILL</span>
                    </span>
                  </div>
                )}

                <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--mute)' }}>
                  {proj.summary}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {proj.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] px-2 py-0.5 rounded-md border"
                      style={{
                        borderColor: 'var(--line)',
                        background: 'var(--bg)',
                        color: 'var(--mute)',
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                  {proj.stack.length > 4 && (
                    <span
                      className="text-[11px] px-2 py-0.5 rounded-md border"
                      style={{
                        borderColor: 'var(--line)',
                        background: 'var(--bg)',
                        color: 'var(--b)',
                      }}
                    >
                      +{proj.stack.length - 4}
                    </span>
                  )}
                </div>
              </div>

              {/* Footer Aksi Kompak 1 Baris */}
              <div
                className="relative z-10 w-full pt-3 mt-1 border-t transition-colors"
                style={{
                  borderColor: selected
                    ? 'color-mix(in srgb, var(--a) 40%, var(--line))'
                    : 'color-mix(in srgb, var(--line) 70%, transparent)',
                }}
              >
                {(() => {
                  const hasProjectTryout = Boolean(proj.deliverables?.liveUrl || proj.deliverables?.repoUrl);
                  return (
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openProjectModal(proj);
                        }}
                        className="btn flex-1 min-w-[160px] py-2 px-3.5 text-xs sm:text-sm"
                      >
                        <Play className="w-3.5 h-3.5 fill-current shrink-0" />
                        <span className="px-font font-bold">Bedah Studi Kasus</span>
                      </button>

                      {hasProjectTryout && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            openProjectModal(proj, 'demo');
                          }}
                          className="rounded-xl px-3 py-2 border text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-all hover:border-[var(--b)] active:scale-95"
                          style={{
                            borderColor: 'color-mix(in srgb, var(--b) 45%, var(--line))',
                            background: 'color-mix(in srgb, var(--b) 10%, var(--bg))',
                            color: 'var(--b)',
                          }}
                        >
                          <Zap className="w-3.5 h-3.5 shrink-0" />
                          <span>Uji Fitur</span>
                        </button>
                      )}

                      {(proj.deliverables?.gallery?.length || 0) > 0 && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            openProjectModal(proj, 'gallery');
                          }}
                          className="rounded-xl px-3 py-2 border text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-all hover:border-[var(--a)] active:scale-95"
                          style={{
                            borderColor: 'var(--line)',
                            background: 'var(--bg)',
                            color: 'var(--ink)',
                          }}
                        >
                          <ImageIcon className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--a)' }} />
                          <span>Lampiran ({proj.deliverables?.gallery?.length || 0})</span>
                        </button>
                      )}
                    </div>
                  );
                })()}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

/* ============================================================================
   STAGE 03: SKILL TREE (MATRIKS KOMPETENSI)
============================================================================ */

function SkillSection({
  selectedSkill,
  setSelectedSkill,
  skillMatchedCount,
  jumpToWorldStage,
  playSfx,
  showToast,
}) {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs sm:text-sm" style={{ color: 'var(--mute)' }}>
          Klik keahlian untuk menyorot proyek terkait di bagian{' '}
          <strong style={{ color: 'var(--ink)' }}>Proyek</strong>.
        </p>

        {selectedSkill && (
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="px-font text-[11px] px-2.5 py-1 rounded-full border"
              style={{
                borderColor: 'var(--a)',
                background: 'color-mix(in srgb, var(--a) 15%, transparent)',
                color: 'var(--a)',
              }}
            >
              {selectedSkill} · {skillMatchedCount} proyek cocok
            </span>
            <button
              type="button"
              onClick={() => jumpToWorldStage('proyek')}
              className="text-xs font-semibold underline inline-flex items-center gap-1"
              style={{ color: 'var(--b)' }}
            >
              <span>Lihat proyek tersorot</span>
              <ArrowUp className="w-3.5 h-3.5 shrink-0" />
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {SKILL_GROUPS.map((group, idx) => {
          const IconComp = SKILL_ICON_MAP[group.iconKey] || Code2;
          const isSpanFull = idx === SKILL_GROUPS.length - 1 && SKILL_GROUPS.length % 2 === 1;
          return (
            <div
              key={group.title}
              className={`rounded-xl p-4 sm:p-5 border space-y-3 transition-colors ${
                isSpanFull ? 'md:col-span-2' : ''
              }`}
              style={{
                borderColor: 'var(--line)',
                background: 'color-mix(in srgb, var(--bg) 68%, transparent)',
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 font-semibold text-sm sm:text-base">
                  <span
                    className="w-8 h-8 rounded-lg border flex items-center justify-center shrink-0"
                    style={{
                      borderColor: 'color-mix(in srgb, var(--b) 45%, var(--line))',
                      background: 'color-mix(in srgb, var(--b) 12%, var(--bg2))',
                      color: 'var(--b)',
                    }}
                  >
                    <IconComp className="w-4 h-4" />
                  </span>
                  <span>{group.title}</span>
                </div>
                <span className="px-font text-[11px]" style={{ color: 'var(--mute)' }}>
                  {group.items.length} item
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => {
                  const active = selectedSkill === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => {
                        playSfx('chime');
                        setSelectedSkill(active ? null : item);
                        showToast(
                          active
                            ? 'Sorotan skill dihapus'
                            : `Menyorot proyek dengan skill: ${item}`
                        );
                      }}
                      className="text-xs px-3 py-1.5 rounded-lg border transition-all hover:border-[var(--b)] active:scale-95"
                      style={{
                        borderColor: active ? 'var(--a)' : 'var(--line)',
                        background: active
                          ? 'color-mix(in srgb, var(--a) 22%, transparent)'
                          : 'var(--bg2)',
                        color: active ? 'var(--a)' : 'var(--ink)',
                      }}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ============================================================================
   STAGE 04: SERTIFIKAT (TROPHY ROOM)
============================================================================ */

function SertifikatSection({
  certCategories,
  certFilter,
  setCertFilter,
  filteredCertificates,
  setActiveCert,
  playSfx,
}) {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        {certCategories.map((cat) => {
          const isOn = certFilter === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => {
                playSfx('chime');
                setCertFilter(cat);
              }}
              className="text-xs font-medium px-3.5 py-1.5 rounded-full border transition-all active:scale-95"
              style={{
                borderColor: isOn ? 'var(--a)' : 'var(--line)',
                background: isOn ? 'var(--a)' : 'color-mix(in srgb, var(--bg) 72%, transparent)',
                color: isOn ? '#FFFFFF' : 'var(--mute)',
              }}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {filteredCertificates.map((cert, idx) => {
          const isSpanFull =
            idx === filteredCertificates.length - 1 && filteredCertificates.length % 2 === 1;
          return (
          <div
            key={cert.id}
            onClick={() => {
              playSfx('chime');
              setActiveCert(cert);
            }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActiveCert(cert);
              }
            }}
            className={`tilt-card group rounded-2xl p-4 sm:p-5 border cursor-pointer flex flex-col justify-between gap-3.5 ${
              isSpanFull ? 'md:col-span-2' : ''
            }`}
            style={{
              borderColor: 'var(--line)',
              background: 'color-mix(in srgb, var(--bg) 70%, transparent)',
            }}
          >
            <div className="space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span
                    className="text-[11px] px-2.5 py-0.5 rounded-md border font-medium"
                    style={{
                      borderColor: 'color-mix(in srgb, var(--b) 55%, var(--line))',
                      background: 'color-mix(in srgb, var(--b) 10%, transparent)',
                      color: 'var(--b)',
                    }}
                  >
                    {cert.category}
                  </span>
                  <span className="px-font text-[11px]" style={{ color: 'var(--mute)' }}>
                    {cert.date}
                  </span>
                </div>
                <span
                  className="w-8 h-8 rounded-lg border flex items-center justify-center shrink-0"
                  style={{
                    borderColor: 'color-mix(in srgb, var(--a) 45%, var(--line))',
                    background: 'color-mix(in srgb, var(--a) 12%, var(--bg2))',
                    color: 'var(--a)',
                  }}
                >
                  <Award className="w-4 h-4" />
                </span>
              </div>
              <h3 className="font-semibold text-sm sm:text-base leading-snug group-hover:text-[var(--b)] transition-colors">
                {cert.title}
              </h3>
              <div className="text-xs font-medium" style={{ color: 'var(--a)' }}>
                {cert.issuer}
              </div>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--mute)' }}>
                {cert.competency}
              </p>
            </div>
            <div
              className="flex items-center justify-between text-xs font-semibold pt-2.5 border-t"
              style={{
                borderColor: 'color-mix(in srgb, var(--line) 75%, transparent)',
                color: 'var(--b)',
              }}
            >
              <span className="px-font text-[11px]" style={{ color: 'var(--mute)' }}>
                ID: {cert.credentialId}
              </span>
              <span className="inline-flex items-center gap-1">
                <span>Pratinjau</span>
                <ExternalLink className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </div>
          );
        })}
      </div>
    </div>
  );
}

/* ============================================================================
   STAGE 05: KONTAK (COMMS TOWER)
============================================================================ */

function KontakSection({
  copiedField,
  copyToClipboard,
  mailtoUrl,
  showDirectButtons = true,
}) {
  return (
    <div className="space-y-4">
      <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--mute)' }}>
        Terbuka untuk diskusi magang semester 6, proyek freelance, maupun kolaborasi pengembangan
        perangkat lunak dan analisis sistem.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        <div
          className="tilt-card rounded-xl p-4 border flex items-center justify-between gap-3"
          style={{
            borderColor: 'var(--line)',
            background: 'color-mix(in srgb, var(--bg) 70%, transparent)',
          }}
        >
          <div className="flex items-center gap-3 min-w-0">
            <span
              className="w-10 h-10 rounded-xl border flex items-center justify-center shrink-0"
              style={{
                borderColor: 'color-mix(in srgb, var(--b) 50%, var(--line))',
                background: 'color-mix(in srgb, var(--b) 12%, var(--bg2))',
                color: 'var(--b)',
              }}
            >
              <Mail className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <div className="text-xs" style={{ color: 'var(--mute)' }}>
                Email Utama
              </div>
              <div
                className="font-semibold text-sm sm:text-base truncate"
                style={{ color: 'var(--b)' }}
              >
                {PROFILE.email}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => copyToClipboard(PROFILE.email, 'Email')}
            className="p-2.5 rounded-lg border shrink-0 transition-colors hover:border-[var(--b)] active:scale-95"
            style={{ borderColor: 'var(--line)', background: 'var(--bg2)' }}
            aria-label="Salin Email"
            title="Salin Email"
          >
            {copiedField === 'Email' ? (
              <Check className="w-4 h-4" style={{ color: 'var(--b)' }} />
            ) : (
              <Copy className="w-4 h-4" />
            )}
          </button>
        </div>

        <a
          href={PROFILE.linkedin}
          target="_blank"
          rel="noreferrer"
          className="tilt-card rounded-xl p-4 border flex items-center justify-between gap-3"
          style={{
            borderColor: 'var(--line)',
            background: 'color-mix(in srgb, var(--bg) 70%, transparent)',
          }}
        >
          <div className="flex items-center gap-3 min-w-0">
            <span
              className="w-10 h-10 rounded-xl border flex items-center justify-center shrink-0"
              style={{
                borderColor: 'color-mix(in srgb, var(--a) 50%, var(--line))',
                background: 'color-mix(in srgb, var(--a) 12%, var(--bg2))',
                color: 'var(--a)',
              }}
            >
              <LinkedinIcon className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <div className="text-xs" style={{ color: 'var(--mute)' }}>
                LinkedIn
              </div>
              <div
                className="font-semibold text-sm sm:text-base truncate"
                style={{ color: 'var(--b)' }}
              >
                {PROFILE.linkedinLabel}
              </div>
            </div>
          </div>
          <ArrowUpRight className="w-4 h-4 shrink-0 opacity-75" style={{ color: 'var(--b)' }} />
        </a>
      </div>

      {showDirectButtons && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <a
            href={mailtoUrl}
            className="tilt-card rounded-xl px-4 py-3 border text-xs sm:text-sm font-semibold inline-flex items-center justify-between gap-2"
            style={{
              borderColor: 'color-mix(in srgb, var(--b) 65%, var(--line))',
              background: 'color-mix(in srgb, var(--b) 12%, var(--bg2))',
              color: 'var(--b)',
            }}
          >
            <span className="inline-flex items-center gap-2">
              <Mail className="w-4 h-4" />
              <span>Kirim Email Langsung</span>
            </span>
            <ArrowUpRight className="w-4 h-4 shrink-0" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="tilt-card rounded-xl px-4 py-3 border text-xs sm:text-sm font-semibold inline-flex items-center justify-between gap-2"
            style={{
              borderColor: 'color-mix(in srgb, var(--a) 65%, var(--line))',
              background: 'color-mix(in srgb, var(--a) 12%, var(--bg2))',
              color: 'var(--a)',
            }}
          >
            <span className="inline-flex items-center gap-2">
              <LinkedinIcon className="w-4 h-4" />
              <span>Kunjungi LinkedIn</span>
            </span>
            <ArrowUpRight className="w-4 h-4 shrink-0" />
          </a>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   PRATINJAU BLUEPRINT VISUAL BAWAAN (TAMPIL OTOMATIS SEBELUM GAMBAR DIUNGGAH)
============================================================================ */

function ProjectBlueprintPreview({ kind, large = false }) {
  const pad = large ? 'p-5 sm:p-7' : 'p-3.5';
  const textSz = large ? 'text-xs sm:text-sm' : 'text-[10px]';

  if (kind === 'pos-ui') {
    return (
      <div className={`deliverable-blueprint-canvas w-full h-full ${pad} flex flex-col justify-between gap-2.5`}>
        <div className="relative z-10 flex items-center justify-between text-[10px] px-font" style={{ color: 'var(--b)' }}>
          <span>LARAVEL POS // KASIR MEJA #04</span>
          <span className="px-1.5 py-0.5 rounded bg-[#22C55E]/20 text-[#4ADE80]">SANCTUM OK</span>
        </div>
        <div className="relative z-10 grid grid-cols-5 gap-2 flex-1 items-center">
          <div className="col-span-3 grid grid-cols-2 gap-1.5">
            {['Nasi Goreng · 28k', 'Ayam Bakar · 34k', 'Es Teh · 8k', 'Jus Alpukat · 16k'].map((m) => (
              <div
                key={m}
                className={`rounded-lg border p-2 ${textSz} font-medium`}
                style={{ borderColor: 'var(--line)', background: 'color-mix(in srgb, var(--bg2) 90%, transparent)' }}
              >
                {m}
              </div>
            ))}
          </div>
          <div
            className={`col-span-2 rounded-lg border p-2.5 space-y-1.5 ${textSz}`}
            style={{ borderColor: 'var(--a)', background: 'color-mix(in srgb, var(--bg2) 92%, transparent)' }}
          >
            <div className="px-font font-bold" style={{ color: 'var(--a)' }}>ORDER #108</div>
            <div className="flex justify-between"><span>2x Item</span><span>Rp62.000</span></div>
            <div className="flex justify-between" style={{ color: 'var(--mute)' }}><span>PPN 10%</span><span>Rp6.200</span></div>
            <div className="pt-1 border-t flex justify-between font-bold" style={{ borderColor: 'var(--line)', color: 'var(--b)' }}>
              <span>Total</span><span>Rp68.200</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (kind === 'pos-rbac') {
    return (
      <div className={`deliverable-blueprint-canvas w-full h-full ${pad} flex flex-col justify-center gap-2`}>
        <div className="relative z-10 px-font text-[10px]" style={{ color: 'var(--a)' }}>
          MATRIKS HAK AKSES ROLE-BASED ACCESS CONTROL
        </div>
        <div className={`relative z-10 grid grid-cols-4 gap-1.5 text-center ${textSz}`}>
          {['Role', 'Kasir POS', 'Menu/Harga', 'Laporan'].map((h) => (
            <div key={h} className="px-font font-bold py-1 rounded bg-[var(--bg2)] border border-[var(--line)]">
              {h}
            </div>
          ))}
          {[
            ['Owner', '✓', '✓', '✓'],
            ['Kasir', '✓', '—', '—'],
            ['Dapur', 'Antrean', '—', '—'],
          ].flat().map((cell, i) => (
            <div
              key={i}
              className="py-1 rounded border"
              style={{
                borderColor: 'var(--line)',
                background: cell === '✓' ? 'color-mix(in srgb, var(--b) 15%, var(--bg2))' : 'var(--bg2)',
                color: cell === '✓' ? 'var(--b)' : 'var(--mute)',
              }}
            >
              {cell}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (kind === 'ruteku-dashboard') {
    return (
      <div className={`deliverable-blueprint-canvas w-full h-full ${pad} flex flex-col justify-between gap-2`}>
        <div className="relative z-10 flex justify-between px-font text-[10px]" style={{ color: 'var(--b)' }}>
          <span>RUTEKU // AUTO-SORT ROUTE</span>
          <span style={{ color: 'var(--a)' }}>3 KUNJUNGAN AKTIF</span>
        </div>
        <div className={`relative z-10 space-y-1.5 ${textSz}`}>
          {[
            { time: '09:00', name: 'Klinik Sejahtera · 1.4 km', badge: 'PRIORITAS #1' },
            { time: '10:30', name: 'CV Mitra Karya · 3.1 km', badge: 'PRIORITAS #2' },
            { time: '13:00', name: 'Gudang Utara · 6.8 km', badge: 'TERJADWAL' },
          ].map((stop) => (
            <div
              key={stop.name}
              className="rounded-lg border px-2.5 py-1.5 flex items-center justify-between gap-2"
              style={{ borderColor: 'var(--line)', background: 'color-mix(in srgb, var(--bg2) 90%, transparent)' }}
            >
              <span><strong style={{ color: 'var(--b)' }}>{stop.time}</strong> · {stop.name}</span>
              <span className="px-font text-[9px] px-1.5 py-0.5 rounded bg-[var(--a)]/20" style={{ color: 'var(--a)' }}>
                {stop.badge}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (kind === 'ruteku-ticket') {
    return (
      <div className={`deliverable-blueprint-canvas w-full h-full ${pad} flex flex-col justify-center gap-2.5`}>
        <div className="relative z-10 flex items-center justify-between px-font text-[10px]" style={{ color: 'var(--b)' }}>
          <span>TIKET PUBLIK: RTK-204</span>
          <span className="text-[#4ADE80]">TANPA LOGIN</span>
        </div>
        <div className={`relative z-10 grid grid-cols-4 gap-1.5 text-center ${textSz}`}>
          {['1. Terjadwal', '2. Menuju', '3. Diproses', '4. Selesai'].map((step, i) => (
            <div
              key={step}
              className="rounded-lg border p-1.5 font-medium"
              style={{
                borderColor: i <= 2 ? 'var(--b)' : 'var(--line)',
                background: i <= 2 ? 'color-mix(in srgb, var(--b) 16%, var(--bg2))' : 'var(--bg2)',
                color: i <= 2 ? 'var(--b)' : 'var(--mute)',
              }}
            >
              {step}
            </div>
          ))}
        </div>
        <div className="relative z-10 text-[10px] text-center" style={{ color: 'var(--mute)' }}>
          PostgreSQL + Prisma ORM · 8 Tabel Relasional · JWT Auth
        </div>
      </div>
    );
  }

  if (kind === 'builtbyl-sky') {
    return (
      <div className={`deliverable-blueprint-canvas w-full h-full ${pad} flex flex-col items-center justify-center gap-2 text-center`}>
        <div className="relative z-10 flex items-center gap-3">
          <PixelCloudSVG variant="puff" theme="dark" className="w-12 h-auto opacity-85" />
          <PixelCatSVG className={large ? 'w-16 h-16' : 'w-10 h-10'} />
          <PixelCloudSVG variant="fluffy" theme="light" className="w-14 h-auto opacity-85" />
        </div>
        <div className="relative z-10 px-font text-sm sm:text-base font-bold">
          Living Pixel Sky × Parallax Clouds
        </div>
        <div className={`relative z-10 ${textSz}`} style={{ color: 'var(--mute)' }}>
          Starry Night &amp; Daylight Sky · GPU 3-Tier Clouds · 8-Bit Web Audio
        </div>
      </div>
    );
  }

  if (kind === 'builtbyl-arch') {
    return (
      <div className={`deliverable-blueprint-canvas w-full h-full ${pad} flex flex-col justify-center gap-2`}>
        <div className="relative z-10 px-font text-[10px]" style={{ color: 'var(--b)' }}>
          ARSITEKTUR 3 FILE TERPISAH
        </div>
        <div className={`relative z-10 grid grid-cols-3 gap-2 ${textSz}`}>
          {[
            { f: 'content.js', d: 'Data & Teks' },
            { f: 'index.css', d: 'Tema & Sky CSS' },
            { f: 'App.jsx', d: 'HTML / JSX UI' },
          ].map((x) => (
            <div
              key={x.f}
              className="rounded-lg border p-2 text-center space-y-0.5"
              style={{ borderColor: 'var(--b)', background: 'var(--bg2)' }}
            >
              <div className="px-font font-bold" style={{ color: 'var(--a)' }}>{x.f}</div>
              <div style={{ color: 'var(--mute)' }}>{x.d}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (kind === 'simatu-flow' || kind === 'simatu-matrix') {
    return (
      <div className={`deliverable-blueprint-canvas w-full h-full ${pad} flex flex-col justify-center gap-2.5`}>
        <div className="relative z-10 px-font text-[10px]" style={{ color: 'var(--a)' }}>
          {kind === 'simatu-flow' ? 'FLOWCHART INPUT → PROSES → PRIORITAS' : 'MATRIKS URGENSI VS DAMPAK'}
        </div>
        <div className={`relative z-10 grid grid-cols-3 gap-1.5 text-center ${textSz}`}>
          {['Input Tugas & Tenggat', 'Hitung Skor Urgensi', 'Urutan Fokus Harian'].map((node, i) => (
            <div
              key={node}
              className="rounded-lg border p-2 font-medium"
              style={{
                borderColor: i === 2 ? 'var(--a)' : 'var(--b)',
                background: 'var(--bg2)',
              }}
            >
              {node}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (kind === 'ontask-erd' || kind === 'ontask-sql') {
    return (
      <div className={`deliverable-blueprint-canvas w-full h-full ${pad} flex flex-col justify-center gap-2`}>
        <div className="relative z-10 flex items-center justify-between px-font text-[10px]" style={{ color: 'var(--b)' }}>
          <span>DATASET ONTASK: 69 KOLOM → 4 TABEL 3NF</span>
          <span style={{ color: 'var(--a)' }}>MYSQL</span>
        </div>
        <div className={`relative z-10 grid grid-cols-2 gap-1.5 ${textSz}`}>
          {[
            'tbl_mahasiswa (PK)',
            'tbl_mata_kuliah (PK)',
            'tbl_sesi_belajar (FK)',
            'tbl_aktivitas (FK)',
          ].map((tbl) => (
            <div
              key={tbl}
              className="rounded-lg border px-2 py-1.5 font-mono"
              style={{ borderColor: 'var(--b)', background: 'var(--bg2)', color: 'var(--ink)' }}
            >
              {tbl}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (kind === 'nb-colab' || kind === 'nb-chart') {
    return (
      <div className={`deliverable-blueprint-canvas w-full h-full ${pad} flex flex-col justify-center gap-2`}>
        <div className="relative z-10 px-font text-[10px]" style={{ color: 'var(--b)' }}>
          PYTHON NLP · NAÏVE BAYES SENTIMENT PIPELINE
        </div>
        <div className={`relative z-10 space-y-1.5 ${textSz}`}>
          {[
            { label: 'Positif', pct: 46, color: '#4ADE80' },
            { label: 'Netral', pct: 34, color: '#8FE3E0' },
            { label: 'Negatif', pct: 20, color: '#FF6F91' },
          ].map((bar) => (
            <div key={bar.label} className="space-y-0.5">
              <div className="flex justify-between">
                <span>{bar.label}</span>
                <span className="px-font" style={{ color: bar.color }}>{bar.pct}%</span>
              </div>
              <div className="h-1.5 rounded-full bg-[var(--bg2)] overflow-hidden">
                <div className="h-full rounded-full" style={{ width: `${bar.pct}%`, background: bar.color }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Default: kebaya-carousel / kebaya-infografis
  return (
    <div className={`deliverable-blueprint-canvas w-full h-full ${pad} flex flex-col justify-center gap-2`}>
      <div className="relative z-10 px-font text-[10px]" style={{ color: 'var(--a)' }}>
        CANVA &amp; PICSART · STORYBOARDING EDUKASI KEBAYA
      </div>
      <div className={`relative z-10 grid grid-cols-3 gap-1.5 text-center ${textSz}`}>
        {['01 Hook Budaya', '02 Filosofi & Ragam', '03 Pelestarian'].map((slide, idx) => (
          <div
            key={slide}
            className="rounded-lg border p-2 space-y-1"
            style={{
              borderColor: idx === 0 ? 'var(--a)' : 'var(--b)',
              background: 'color-mix(in srgb, var(--bg2) 92%, transparent)',
            }}
          >
            <div className="px-font text-[9px]" style={{ color: 'var(--b)' }}>SLIDE 0{idx + 1}</div>
            <div className="font-semibold leading-tight">{slide}</div>
          </div>
        ))}
      </div>
    </div>
  );
}


/* ============================================================================
   MODAL 1: DEEP-DIVE CASE STUDY (ANALYST · ENGINEER · UJI FITUR · LAMPIRAN)
============================================================================ */

function ProjectModal({
  activeProject,
  onClose,
  projectPerspective,
  viewedPerspectives,
  switchPerspective,
  playSfx,
}) {
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const [failedImages, setFailedImages] = useState({});

  const gallery = activeProject?.deliverables?.gallery || [];

  // Close lightbox first on Escape before closing the project modal
  useEffect(() => {
    if (lightboxIdx === null) return;
    const onEsc = (e) => {
      if (e.key === 'Escape') {
        e.stopImmediatePropagation();
        setLightboxIdx(null);
      } else if (e.key === 'ArrowRight' && gallery.length > 1) {
        setLightboxIdx((i) => (i + 1) % gallery.length);
      } else if (e.key === 'ArrowLeft' && gallery.length > 1) {
        setLightboxIdx((i) => (i - 1 + gallery.length) % gallery.length);
      }
    };
    window.addEventListener('keydown', onEsc, true);
    return () => window.removeEventListener('keydown', onEsc, true);
  }, [lightboxIdx, gallery.length]);

  if (!activeProject) return null;

  const deliverables = activeProject.deliverables || {
    demoTitle: 'Uji Coba Fitur Sorotan',
    demoSubtitle: 'Simulasi interaktif singkat fitur unggulan proyek.',
    gallery: [],
  };

  const hasTryout = Boolean(deliverables.liveUrl || deliverables.repoUrl);

  const hasGallery = gallery.length > 0;

  const tabs = [
    { id: 'analyst', label: 'Analyst', icon: BookOpen, accent: 'var(--b)', activeText: '#0F0E24', checked: viewedPerspectives.analyst },
    { id: 'engineer', label: 'Engineer', icon: Code2, accent: 'var(--a)', activeText: '#FFFFFF', checked: viewedPerspectives.engineer },
    ...(hasTryout
      ? [{ id: 'demo', label: 'Uji Fitur', icon: Zap, accent: 'var(--b)', activeText: '#0F0E24', checked: false }]
      : []),
    ...(hasGallery
      ? [{ id: 'gallery', label: `Lampiran (${gallery.length})`, icon: ImageIcon, accent: 'var(--a)', activeText: '#FFFFFF', checked: false }]
      : []),
  ];

  const lightboxItem = lightboxIdx !== null ? gallery[lightboxIdx] : null;
  const isImageValid = (item) => Boolean(item?.image && !failedImages[item.id]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="panel-box w-full max-w-3xl max-h-[90vh] overflow-y-auto p-5 sm:p-7 space-y-5 screen-fade"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3 min-w-0">
            <span
              className="w-11 h-11 rounded-xl border flex items-center justify-center text-xl shrink-0"
              style={{ borderColor: 'var(--a)', background: 'color-mix(in srgb, var(--a) 14%, var(--bg))' }}
              aria-hidden="true"
            >
              {activeProject.emoji}
            </span>
            <div className="space-y-0.5 min-w-0">
              <div className="text-xs font-medium" style={{ color: 'var(--b)' }}>
                {activeProject.type} · {activeProject.role}
              </div>
              <h3 className="px-font text-xl sm:text-2xl font-bold leading-tight">
                {activeProject.title}
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg border shrink-0"
            style={{ borderColor: 'var(--line)', background: 'var(--bg)' }}
            aria-label="Tutup modal studi kasus"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div
          className="rounded-xl p-3.5 border text-xs sm:text-sm"
          style={{ borderColor: 'var(--line)', background: 'var(--bg)' }}
        >
          <strong style={{ color: 'var(--a)' }}>Situasi &amp; Masalah: </strong>
          <span style={{ color: 'var(--mute)' }}>{activeProject.situation}</span>
        </div>

        {/* Tab Explorer: Analyst · Engineer · (Uji Fitur untuk RuteKu & SIMATU) · Lampiran */}
        <div
          role="tablist"
          aria-label="Navigasi detail studi kasus"
          className={`grid ${tabs.length >= 4 ? 'grid-cols-2 sm:grid-cols-4' : tabs.length === 3 ? 'grid-cols-3' : 'grid-cols-2'} gap-1.5 p-1.5 rounded-xl border`}
          style={{ borderColor: 'var(--line)', background: 'var(--bg)' }}
        >
          {tabs.map((tab) => {
            const IconComp = tab.icon;
            const active = projectPerspective === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => switchPerspective(tab.id)}
                className="py-2 px-2.5 rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-1.5"
                style={{
                  background: active ? tab.accent : 'transparent',
                  color: active ? tab.activeText : 'var(--mute)',
                }}
              >
                <IconComp className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{tab.label}</span>
                {tab.checked && <Check className="w-3 h-3 opacity-80 shrink-0" />}
              </button>
            );
          })}
        </div>

        <div>
          {/* TAB 1 & 2: ANALYST / ENGINEER */}
          {(projectPerspective === 'analyst' || projectPerspective === 'engineer') && (
            <div className="space-y-2.5 screen-fade">
              <div
                className="px-font text-xs uppercase tracking-wider"
                style={{ color: projectPerspective === 'analyst' ? 'var(--b)' : 'var(--a)' }}
              >
                {projectPerspective === 'analyst'
                  ? 'ANALISIS KEBUTUHAN & PERANCANGAN SISTEM'
                  : 'IMPLEMENTASI TEKNIS & ARSITEKTUR'}
              </div>
              <ul className="space-y-2 text-sm" style={{ color: 'var(--ink)' }}>
                {(projectPerspective === 'analyst'
                  ? activeProject.analystView
                  : activeProject.engineerView
                ).map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <ChevronRight
                      className="w-3.5 h-3.5 mt-0.5 shrink-0"
                      style={{ color: projectPerspective === 'analyst' ? 'var(--b)' : 'var(--a)' }}
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* TAB 3: TAUTAN UJI FITUR LANGSUNG */}
          {hasTryout && projectPerspective === 'demo' && (
            <div className="space-y-3 screen-fade">
              <div
                className="rounded-xl border p-4 sm:p-5 space-y-3"
                style={{ borderColor: 'var(--b)', background: 'var(--bg)' }}
              >
                <div className="px-font text-xs uppercase tracking-wider flex items-center gap-1.5" style={{ color: 'var(--b)' }}>
                  <Zap className="w-3.5 h-3.5" />
                  <span>TAUTAN UJI FITUR // {deliverables.demoTitle}</span>
                </div>
                <p className="text-xs sm:text-sm leading-relaxed whitespace-pre-line" style={{ color: 'var(--mute)' }}>
                  {deliverables.demoSubtitle}
                </p>

                <div className="pt-1 flex flex-col gap-2.5">
                  {deliverables.liveUrl && (
                    <div className="flex flex-wrap items-center gap-2.5">
                      <a
                        href={deliverables.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn px-4 py-2.5 text-xs sm:text-sm inline-flex items-center gap-2"
                      >
                        <span>Buka Aplikasi Live</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                      <span className="text-[11px] font-mono break-all" style={{ color: 'var(--mute)' }}>
                        {deliverables.liveUrl}
                      </span>
                    </div>
                  )}

                  {deliverables.repoUrl && (
                    <div className="flex flex-wrap items-center gap-2.5">
                      <a
                        href={deliverables.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="ghost px-4 py-2 text-xs sm:text-sm font-semibold inline-flex items-center gap-2"
                      >
                        <GithubIcon className="w-4 h-4" />
                        <span>Repositori</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                      <span className="text-[11px] font-mono break-all" style={{ color: 'var(--mute)' }}>
                        {deliverables.repoUrl}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: LAMPIRAN HASIL PROYEK NYATA (GALERI GAMBAR + LIGHTBOX) */}
          {projectPerspective === 'gallery' && (
            <div className="space-y-3.5 screen-fade">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="px-font text-xs uppercase tracking-wider" style={{ color: 'var(--a)' }}>
                  LAMPIRAN HASIL PROYEK ({gallery.length} ARTEFAK)
                </div>
              </div>

              <div className={`grid grid-cols-1 ${gallery.length > 1 ? 'sm:grid-cols-2' : ''} gap-3.5 items-start`}>
                {gallery.map((item, idx) => {
                  const hasImg = isImageValid(item);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        playSfx('chime');
                        setLightboxIdx(idx);
                      }}
                      className="deliverable-shot-card group rounded-2xl border overflow-hidden text-left flex flex-col"
                      style={{ borderColor: 'var(--line)', background: 'var(--bg)' }}
                    >
                      <div
                        className="relative aspect-[16/10] w-full overflow-hidden border-b"
                        style={{ borderColor: 'var(--line)', background: hasImg ? 'var(--bg2)' : undefined }}
                      >
                        {hasImg ? (
                          <img
                            src={item.image}
                            alt={item.title}
                            onError={() => setFailedImages((prev) => ({ ...prev, [item.id]: true }))}
                            className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                          />
                        ) : (
                          <ProjectBlueprintPreview kind={item.previewKind} />
                        )}

                        <span
                          className="px-font absolute top-2 left-2 text-[9px] font-bold px-2 py-0.5 rounded-md border backdrop-blur-sm"
                          style={{
                            borderColor: hasImg ? 'var(--b)' : 'var(--line)',
                            background: 'rgba(15, 14, 36, 0.78)',
                            color: hasImg ? '#8FE3E0' : '#ECEAF8',
                          }}
                        >
                          {item.tag}
                        </span>

                        <span
                          className="absolute bottom-2 right-2 p-1.5 rounded-lg border backdrop-blur-sm opacity-85 group-hover:opacity-100 transition-opacity"
                          style={{
                            borderColor: 'var(--b)',
                            background: 'rgba(15, 14, 36, 0.78)',
                            color: '#8FE3E0',
                          }}
                          aria-hidden="true"
                        >
                          <ZoomIn className="w-3.5 h-3.5" />
                        </span>
                      </div>

                      <div className="p-3.5 space-y-1 flex-1 flex flex-col justify-between">
                        <div className="space-y-1">
                          <div className="font-semibold text-xs sm:text-sm leading-snug group-hover:text-[var(--b)] transition-colors">
                            {item.title}
                          </div>
                          <p className="text-[11px] leading-relaxed" style={{ color: 'var(--mute)' }}>
                            {item.caption}
                          </p>
                        </div>
                        {!hasImg && item.fileHint && (
                          <div className="pt-2 text-[10px] font-mono truncate" style={{ color: 'var(--b)' }}>
                            Slot gambar: {item.fileHint}
                          </div>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <div
          className="rounded-xl p-3.5 border text-xs sm:text-sm space-y-1"
          style={{
            borderColor: 'color-mix(in srgb, var(--b) 50%, var(--line))',
            background: 'var(--bg)',
          }}
        >
          <div>
            <strong style={{ color: 'var(--b)' }}>Hasil: </strong>
            <span>{activeProject.result}</span>
          </div>
          <div className="text-xs" style={{ color: 'var(--mute)' }}>
            Status: {activeProject.status}
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {activeProject.stack.map((tech) => (
            <span
              key={tech}
              className="text-xs px-2.5 py-1 rounded-md border"
              style={{ borderColor: 'var(--b)', color: 'var(--b)' }}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* FULL-SCREEN LIGHTBOX ZOOM OVERLAY */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/88 backdrop-blur-md"
          onClick={(e) => {
            e.stopPropagation();
            setLightboxIdx(null);
          }}
        >
          <div
            className="panel-box w-full max-w-4xl p-4 sm:p-6 space-y-4 screen-fade"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="px-font text-[11px] uppercase tracking-wider" style={{ color: 'var(--b)' }}>
                  {lightboxItem.tag} · LAMPIRAN {lightboxIdx + 1}/{gallery.length}
                </div>
                <h4 className="px-font text-lg sm:text-xl font-bold">{lightboxItem.title}</h4>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                className="p-2 rounded-lg border"
                style={{ borderColor: 'var(--line)', background: 'var(--bg)' }}
                aria-label="Tutup pratinjau penuh"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div
              className="rounded-xl border overflow-hidden flex items-center justify-center min-h-[260px] sm:min-h-[340px]"
              style={{ borderColor: 'var(--line)', background: 'var(--bg)' }}
            >
              {isImageValid(lightboxItem) ? (
                <img
                  src={lightboxItem.image}
                  alt={lightboxItem.title}
                  className="lightbox-image-frame w-full"
                />
              ) : (
                <div className="w-full h-[280px] sm:h-[340px]">
                  <ProjectBlueprintPreview kind={lightboxItem.previewKind} large />
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-0.5 text-xs sm:text-sm max-w-xl">
                <p style={{ color: 'var(--ink)' }}>{lightboxItem.caption}</p>
                {!isImageValid(lightboxItem) && lightboxItem.fileHint && (
                  <p className="text-[11px] font-mono" style={{ color: 'var(--b)' }}>
                    Tip: Taruh screenshot asli di {lightboxItem.fileHint} lalu isi properti image di src/content.js
                  </p>
                )}
              </div>

              {gallery.length > 1 && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setLightboxIdx((i) => (i - 1 + gallery.length) % gallery.length)}
                    className="ghost !py-1.5 !px-3 text-xs inline-flex items-center gap-1"
                  >
                    <ChevronLeft className="w-4 h-4" /> Sebelumnya
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIdx((i) => (i + 1) % gallery.length)}
                    className="ghost !py-1.5 !px-3 text-xs inline-flex items-center gap-1"
                  >
                    Berikutnya <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   MODAL 2: CERTIFICATE LIGHTBOX PREVIEW
============================================================================ */

function CertificateModal({ activeCert, onClose }) {
  if (!activeCert) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="panel-box w-full max-w-3xl p-5 sm:p-6 space-y-4 screen-fade max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="px-font text-xs uppercase" style={{ color: 'var(--b)' }}>
              {activeCert.category} · {activeCert.date}
            </div>
            <h3 className="px-font text-2xl font-bold mt-0.5">{activeCert.title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg border"
            style={{ borderColor: 'var(--line)', background: 'var(--bg)' }}
            aria-label="Tutup pratinjau sertifikat"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Real PDF Certificate Viewer or Fallback Frame */}
        {activeCert.pdfUrl ? (
          <div className="space-y-2.5">
            <div
              className="rounded-xl border overflow-hidden"
              style={{ borderColor: 'var(--line)', background: 'var(--bg)' }}
            >
              <iframe
                src={activeCert.pdfUrl}
                title={`Pratinjau Sertifikat ${activeCert.title}`}
                className="w-full h-[380px] sm:h-[460px]"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span style={{ color: 'var(--mute)' }}>
                Penerbit: {activeCert.issuer} · ID: <span className="font-mono">{activeCert.credentialId}</span>
              </span>
              <a
                href={activeCert.pdfUrl}
                target="_blank"
                rel="noreferrer"
                className="ghost !py-1.5 !px-3 text-xs font-semibold inline-flex items-center gap-1.5"
                style={{ borderColor: 'var(--b)', color: 'var(--b)' }}
              >
                <span>Buka / Unduh PDF Penuh</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        ) : (
          <div
            className="rounded-xl border-2 border-dashed p-6 text-center space-y-2"
            style={{ borderColor: 'var(--b)', background: 'var(--bg)' }}
          >
            <Award className="w-10 h-10 mx-auto" style={{ color: 'var(--a)' }} />
            <div className="px-font text-lg font-bold">{activeCert.title}</div>
            <div className="text-xs" style={{ color: 'var(--b)' }}>
              Diberikan kepada {PROFILE.name}
            </div>
            <div className="text-xs" style={{ color: 'var(--mute)' }}>
              Penerbit: {activeCert.issuer} · ID: {activeCert.credentialId}
            </div>
          </div>
        )}

        <p className="text-sm" style={{ color: 'var(--ink)' }}>
          {activeCert.competency}
        </p>
        <p className="text-xs" style={{ color: 'var(--mute)' }}>
          {activeCert.note}
        </p>
      </div>
    </div>
  );
}

/* ============================================================================
   NOTIFICATIONS: ACHIEVEMENT POPUP & TOAST
============================================================================ */

function NotificationLayer({ badgePopup, toast, isWorldBottomDock }) {
  const bottomOffset = isWorldBottomDock ? '92px' : '24px';

  return (
    <>
      {badgePopup && (
        <div
          className="fixed right-4 z-50 panel-box px-4 py-3 flex items-center gap-3 shadow-2xl screen-fade"
          style={{
            bottom: bottomOffset,
            borderColor: 'var(--a)',
          }}
        >
          <span className="text-2xl">{badgePopup.icon}</span>
          <div>
            <div className="px-font text-[10px] uppercase tracking-wider" style={{ color: 'var(--a)' }}>
              ACHIEVEMENT UNLOCKED (+{badgePopup.xp} XP)
            </div>
            <div className="px-font text-sm font-bold">{badgePopup.title}</div>
            <div className="text-xs" style={{ color: 'var(--mute)' }}>
              {badgePopup.desc}
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div
          className="fixed left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full border text-xs sm:text-sm font-medium shadow-xl screen-fade"
          style={{
            bottom: bottomOffset,
            borderColor: 'var(--b)',
            background: 'var(--bg2)',
            color: 'var(--ink)',
          }}
        >
          {toast}
        </div>
      )}
    </>
  );
}

/* ============================================================================
   KOMPONEN UTAMA APLIKASI (BUILTBYL)
   ----------------------------------------------------------------------------
   • Isi Konten     : src/content.js
   • Gaya & CSS     : src/index.css
   • Komponen UI    : src/App.jsx
                      PortfolioSections.jsx, PortfolioModals.jsx
============================================================================ */

export default function App() {
  // Core Navigation & Theme State
  const [theme, setTheme] = useState('dark');
  const [soundOn, setSoundOn] = useState(true);
  const [skyPaused, setSkyPaused] = useState(false);
  const [fastMode, setFastMode] = useState(false);
  const [screen, setScreen] = useState('intro'); // 'intro' | 'mission' | 'runner' | 'world' | 'finish'
  const [missionId, setMissionId] = useState('fs');
  const [careerOpen, setCareerOpen] = useState(true);
  const [heroCatQuoteIdx, setHeroCatQuoteIdx] = useState(-1);
  const [heroCatJump, setHeroCatJump] = useState(false);
  const [heroCatTapCount, setHeroCatTapCount] = useState(0);
  const heroCatTimerRef = useRef(null);
  const [projectFilter, setProjectFilter] = useState('all');

  // Interactive World (Scroll-to-Run + Warp-Pipe) State
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeStageId, setActiveStageId] = useState('tentang');
  const [visitedStages, setVisitedStages] = useState(['tentang']);
  const [isWarping, setIsWarping] = useState(false);
  const [catHopping, setCatHopping] = useState(false);

  // Mini-Runner State
  const MAX_RUNNER_TRIPS = 3;
  const [runnerX, setRunnerX] = useState(8);
  const [runnerY, setRunnerY] = useState(0);
  const [runnerTrips, setRunnerTrips] = useState(0);
  const [runnerCleared, setRunnerCleared] = useState(false);
  const [runnerGameOver, setRunnerGameOver] = useState(false);
  const [runnerHint, setRunnerHint] = useState(
    'Tekan Spasi atau klik area lintasan untuk melompat!'
  );
  const runnerJumpRef = useRef({ active: false, vel: 0, y: 0 });
  const runnerXRef = useRef(8);
  const trippedThisPassRef = useRef(false);
  const runnerTripsRef = useRef(0);

  // Modals, Filters, Achievements, Toasts
  const [activeProject, setActiveProject] = useState(null);
  const [projectPerspective, setProjectPerspective] = useState('analyst');
  const [viewedPerspectives, setViewedPerspectives] = useState({ analyst: false, engineer: false });
  const [activeCert, setActiveCert] = useState(null);
  const [certFilter, setCertFilter] = useState('Semua');
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [unlockedBadges, setUnlockedBadges] = useState([]);
  const [badgePopup, setBadgePopup] = useState(null);
  const [toast, setToast] = useState('');
  const [copiedField, setCopiedField] = useState('');
  const [victoryPlayed, setVictoryPlayed] = useState(false);

  // Ambient Cursor Spotlight & Sky Parallax DOM Ref (Zero React Re-renders)
  const rootRef = useRef(null);

  // Interactive 3D Tilt & Hover State for Class Loadout Cards
  const [hoveredMissionId, setHoveredMissionId] = useState(null);
  const [cardTilt, setCardTilt] = useState({ id: null, rx: 0, ry: 0, gx: 50, gy: 50 });

  // Interactive 3D Tilt, Hover & Selection State for Project Loadout Cards
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [hoveredProjectId, setHoveredProjectId] = useState(null);
  const [projectCardTilt, setProjectCardTilt] = useState({ id: null, rx: 0, ry: 0, gx: 50, gy: 50 });

  // Audio, Timers & Stage Refs
  const audioCtxRef = useRef(null);
  const toastTimerRef = useRef(null);
  const badgeTimerRef = useRef(null);
  const stageRefs = useRef({});

  const activeMissionObj = useMemo(
    () => MISSIONS.find((m) => m.id === missionId) || MISSIONS[0],
    [missionId]
  );

  const totalXp = useMemo(() => {
    const stageXp = visitedStages.length * 200;
    const badgeXp = unlockedBadges.length * 150;
    return stageXp + badgeXp;
  }, [visitedStages, unlockedBadges]);

  const sortedProjects = useMemo(() => {
    if (!fastMode && missionId !== 'all') {
      return PROJECTS.filter((p) => p.categories.includes(missionId));
    }
    if (projectFilter === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.categories.includes(projectFilter));
  }, [fastMode, missionId, projectFilter]);

  const skillMatchedCount = useMemo(() => {
    if (!selectedSkill) return 0;
    const token = selectedSkill.toLowerCase().split(' ')[0];
    return sortedProjects.filter((p) => p.stack.some((s) => s.toLowerCase().includes(token))).length;
  }, [selectedSkill, sortedProjects]);

  const selectedProjectObj = useMemo(
    () => (selectedProjectId ? sortedProjects.find((p) => p.id === selectedProjectId) || null : null),
    [sortedProjects, selectedProjectId]
  );

  const certCategories = useMemo(
    () => ['Semua', ...Array.from(new Set(CERTIFICATES.map((c) => c.category)))],
    []
  );

  const filteredCertificates = useMemo(() => {
    if (certFilter === 'Semua') return CERTIFICATES;
    return CERTIFICATES.filter((c) => c.category === certFilter);
  }, [certFilter]);

  const mailtoUrl = useMemo(() => {
    const subject = encodeURIComponent(
      `Diskusi Peluang Karier – ${activeMissionObj.title} (BuiltByL)`
    );
    const body = encodeURIComponent(activeMissionObj.waText);
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  }, [activeMissionObj]);

  /* --------------------------------------------------------------------------
     8-BIT RETRO WEB AUDIO SYNTHESIZER (NO EXTERNAL AUDIO FILES)
  -------------------------------------------------------------------------- */
  const playSfx = useCallback(
    (type) => {
      if (!soundOn) return;
      try {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return;
        if (!audioCtxRef.current) {
          audioCtxRef.current = new AudioContextClass();
        }
        const ctx = audioCtxRef.current;
        if (ctx.state === 'suspended') {
          ctx.resume();
        }

        const now = ctx.currentTime;
        const playTone = (freq, duration, startOffset = 0, wave = 'square', vol = 0.06) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = wave;
          osc.frequency.setValueAtTime(freq, now + startOffset);
          gain.gain.setValueAtTime(vol, now + startOffset);
          gain.gain.exponentialRampToValueAtTime(0.001, now + startOffset + duration);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + startOffset);
          osc.stop(now + startOffset + duration);
        };

        if (type === 'start') {
          playTone(330, 0.09, 0);
          playTone(440, 0.09, 0.08);
          playTone(659, 0.16, 0.16);
        } else if (type === 'jump') {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'square';
          osc.frequency.setValueAtTime(240, now);
          osc.frequency.exponentialRampToValueAtTime(580, now + 0.14);
          gain.gain.setValueAtTime(0.06, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.15);
        } else if (type === 'bump') {
          playTone(150, 0.12, 0, 'sawtooth', 0.07);
          playTone(110, 0.14, 0.08, 'sawtooth', 0.06);
        } else if (type === 'chime') {
          playTone(587, 0.08, 0);
          playTone(880, 0.14, 0.07);
        } else if (type === 'warp') {
          playTone(520, 0.07, 0);
          playTone(390, 0.07, 0.06);
          playTone(260, 0.11, 0.12);
        } else if (type === 'badge') {
          playTone(523, 0.08, 0);
          playTone(659, 0.08, 0.08);
          playTone(784, 0.08, 0.16);
          playTone(1046, 0.22, 0.24);
        } else if (type === 'gameover') {
          playTone(392, 0.14, 0, 'sawtooth', 0.06);
          playTone(349, 0.14, 0.14, 'sawtooth', 0.06);
          playTone(311, 0.14, 0.28, 'sawtooth', 0.06);
          playTone(220, 0.36, 0.42, 'sawtooth', 0.07);
        } else if (type === 'victory') {
          playTone(523, 0.1, 0);
          playTone(659, 0.1, 0.1);
          playTone(784, 0.1, 0.2);
          playTone(1046, 0.22, 0.3);
          playTone(784, 0.1, 0.54);
          playTone(1046, 0.34, 0.66);
        }
      } catch {
        // Ignore audio restrictions silently
      }
    },
    [soundOn]
  );

  /* --------------------------------------------------------------------------
     HELPERS: TOAST, BADGE UNLOCK, CLIPBOARD, CV DOWNLOAD
  -------------------------------------------------------------------------- */
  const showToast = useCallback((msg) => {
    setToast(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(''), 2800);
  }, []);

  const unlockBadge = useCallback(
    (badgeKey) => {
      setUnlockedBadges((prev) => {
        if (prev.includes(badgeKey)) return prev;
        const def = BADGE_DEFS[badgeKey];
        if (def) {
          playSfx('badge');
          setBadgePopup(def);
          if (badgeTimerRef.current) clearTimeout(badgeTimerRef.current);
          badgeTimerRef.current = setTimeout(() => setBadgePopup(null), 3600);
        }
        return [...prev, badgeKey];
      });
    },
    [playSfx]
  );

  const copyToClipboard = useCallback(
    async (text, label) => {
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const el = document.createElement('textarea');
        el.value = text;
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
      }
      playSfx('chime');
      setCopiedField(label);
      showToast(`${label} berhasil disalin!`);
      setTimeout(() => setCopiedField(''), 2000);
    },
    [playSfx, showToast]
  );

  const handleDownloadCV = useCallback(() => {
    playSfx('chime');
    const a = document.createElement('a');
    a.href = PROFILE.cvUrl || '/CV_Herlina_Safitri.pdf';
    a.download = 'CV_Herlina_Safitri.pdf';
    a.target = '_blank';
    a.rel = 'noreferrer';
    a.click();
    showToast('Mengunduh CV resmi (PDF)...');
  }, [playSfx, showToast]);

  /* --------------------------------------------------------------------------
     EFFECTS: SCROLL, POINTER PARALLAX, MODAL SCROLL-LOCK, KEYBOARD SHORTCUTS
  -------------------------------------------------------------------------- */
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [screen, fastMode]);

  useEffect(() => {
    let rafId = null;
    const onMove = (e) => {
      if (rafId) return;
      const clientX = e.clientX;
      const clientY = e.clientY;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        const el = rootRef.current;
        if (!el) return;
        const nx = clientX / Math.max(window.innerWidth, 1);
        const ny = clientY / Math.max(window.innerHeight, 1);
        el.style.setProperty('--mx', `${Math.round(nx * 100)}%`);
        el.style.setProperty('--my', `${Math.round(ny * 100)}%`);
        el.style.setProperty('--px', ((nx - 0.5) * 2).toFixed(3));
        el.style.setProperty('--py', ((ny - 0.5) * 2).toFixed(3));
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (!activeProject && !activeCert) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [activeProject, activeCert]);

  const jumpToWorldStage = useCallback(
    (stageId) => {
      playSfx('warp');
      if (fastMode) {
        const el = document.getElementById(`fast-stage-${stageId}`);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      if (screen !== 'world') {
        setMissionId('all');
        setProjectFilter('all');
        setScreen('world');
        setActiveStageId(stageId);
        setVisitedStages((prev) => (prev.includes(stageId) ? prev : [...prev, stageId]));
        setTimeout(() => {
          const el = stageRefs.current[stageId];
          if (el) {
            const y = el.getBoundingClientRect().top + window.scrollY - 178;
            window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
          }
        }, 120);
      } else {
        const el = stageRefs.current[stageId];
        if (el) {
          const y = el.getBoundingClientRect().top + window.scrollY - 178;
          window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
        }
      }
    },
    [fastMode, screen, playSfx]
  );

  const triggerJump = useCallback(() => {
    if (runnerCleared || runnerGameOver) return;
    if (!runnerJumpRef.current.active) {
      runnerJumpRef.current = { active: true, vel: 11.2, y: 0 };
      playSfx('jump');
    }
  }, [runnerCleared, runnerGameOver, playSfx]);

  const handleLaunchQuest = useCallback(() => {
    playSfx('start');
    setSelectedProjectId(null);
    runnerXRef.current = 8;
    runnerJumpRef.current = { active: false, vel: 0, y: 0 };
    trippedThisPassRef.current = false;
    runnerTripsRef.current = 0;
    setRunnerX(8);
    setRunnerY(0);
    setRunnerTrips(0);
    setRunnerCleared(false);
    setRunnerGameOver(false);
    setRunnerHint(
      'Tekan Spasi atau klik area lintasan untuk melompat!'
    );
    setScreen('runner');
  }, [playSfx]);

  const openProjectModal = useCallback(
    (proj, initialPerspective = 'analyst') => {
      playSfx('start');
      setSelectedProjectId(proj.id);
      setActiveProject(proj);
      setProjectPerspective(initialPerspective);
      setViewedPerspectives({
        analyst: initialPerspective === 'analyst',
        engineer: initialPerspective === 'engineer',
      });
    },
    [playSfx]
  );

  const switchPerspective = useCallback(
    (persp) => {
      playSfx('chime');
      setProjectPerspective(persp);
      setViewedPerspectives((prev) => {
        const next = { ...prev, [persp]: true };
        if (next.analyst && next.engineer) {
          unlockBadge('dualVision');
        }
        return next;
      });
    },
    [playSfx, unlockBadge]
  );

  // Global Keyboard Shortcuts
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (activeProject) setActiveProject(null);
        if (activeCert) setActiveCert(null);
        return;
      }
      if (activeProject || activeCert) return;

      const isTypingTarget = ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target?.tagName);
      if (isTypingTarget) return;

      if (!fastMode && screen === 'intro' && e.key === 'Enter') {
        if (e.target?.closest?.('button, a')) return;
        e.preventDefault();
        playSfx('start');
        setScreen('mission');
      } else if (!fastMode && screen === 'mission') {
        if (e.key === 'Enter') {
          if (e.target?.closest?.('button, a')) return;
          e.preventDefault();
          handleLaunchQuest();
        } else if (['1', '2', '3'].includes(e.key)) {
          const target = MISSIONS[Number(e.key) - 1];
          if (target) {
            e.preventDefault();
            playSfx('chime');
            setMissionId(target.id);
          }
        }
      } else if (!fastMode && screen === 'runner' && (e.code === 'Space' || e.key === 'ArrowUp')) {
        e.preventDefault();
        triggerJump();
      } else if (!fastMode && screen === 'world' && activeStageId === 'proyek') {
        if (/^[1-9]$/.test(e.key)) {
          const target = sortedProjects[Number(e.key) - 1];
          if (target) {
            e.preventDefault();
            playSfx('chime');
            setSelectedProjectId(target.id);
          }
        } else if (e.key === 'Enter' && selectedProjectObj) {
          if (e.target?.closest?.('button, a')) return;
          e.preventDefault();
          openProjectModal(selectedProjectObj);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    screen,
    fastMode,
    activeStageId,
    activeProject,
    activeCert,
    sortedProjects,
    selectedProjectObj,
    playSfx,
    handleLaunchQuest,
    triggerJump,
    openProjectModal,
  ]);

  /* --------------------------------------------------------------------------
     MINI-RUNNER GAME LOOP (PIXEL CAT + WOODEN LOG + HOUSE)
  -------------------------------------------------------------------------- */
  useEffect(() => {
    if (screen !== 'runner' || fastMode || runnerGameOver || runnerCleared) return;

    let animId;

    const tick = () => {
      runnerXRef.current += 0.24;

      const j = runnerJumpRef.current;
      if (j.active) {
        j.y += j.vel;
        j.vel -= 0.56;
        if (j.y <= 0) {
          j.y = 0;
          j.vel = 0;
          j.active = false;
        }
      }

      const x = runnerXRef.current;
      if (x >= 50 && x <= 54 && j.y < 18 && !trippedThisPassRef.current) {
        trippedThisPassRef.current = true;
        runnerTripsRef.current += 1;
        setRunnerTrips(runnerTripsRef.current);

        if (runnerTripsRef.current >= MAX_RUNNER_TRIPS) {
          runnerXRef.current = 46;
          j.y = 0;
          j.vel = 0;
          j.active = false;
          setRunnerX(46);
          setRunnerY(0);
          setRunnerGameOver(true);
          playSfx('gameover');
          setRunnerHint(
            `💀 Kucing kehabisan nyawa (${MAX_RUNNER_TRIPS}/${MAX_RUNNER_TRIPS} tersandung). Pilih Ulangi Permainan atau Lanjut ke Portofolio.`
          );
          return;
        }

        playSfx('bump');
        const remaining = MAX_RUNNER_TRIPS - runnerTripsRef.current;
        setRunnerHint(
          `Ups! Tersandung batang kayu (${runnerTripsRef.current}/${MAX_RUNNER_TRIPS}) — sisa ${remaining} nyawa, lompat sedikit lebih awal ya!`
        );
        runnerXRef.current = 12;
        j.y = 0;
        j.vel = 0;
        j.active = false;
        setTimeout(() => {
          trippedThisPassRef.current = false;
        }, 350);
      }

      setRunnerX(runnerXRef.current);
      setRunnerY(j.y);

      if (runnerXRef.current >= 84) {
        setRunnerCleared(true);
        playSfx('chime');
        if (runnerTripsRef.current === 0) {
          unlockBadge('jumper');
        }
        return;
      }

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(animId);
    };
  }, [screen, fastMode, runnerGameOver, runnerCleared, playSfx, unlockBadge]);

  // Transisi otomatis ke dunia portofolio setelah kucing berhasil mencapai rumah
  useEffect(() => {
    if (screen !== 'runner' || fastMode || !runnerCleared) return;
    const timer = setTimeout(() => {
      setScreen('world');
    }, 900);
    return () => clearTimeout(timer);
  }, [screen, fastMode, runnerCleared]);

  /* --------------------------------------------------------------------------
     SCROLL-TO-RUN TRACKER IN UNIFIED WORLD SCREEN
  -------------------------------------------------------------------------- */
  useEffect(() => {
    if (screen !== 'world' || fastMode) return;

    let hopTimeout;
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      setScrollProgress(pct);

      const nearLog = [18, 38, 58, 78].some((mark) => Math.abs(pct - mark) < 4.5);
      setCatHopping(nearLog);

      let current = 'tentang';
      for (const st of STAGES) {
        const el = stageRefs.current[st.id];
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 240) {
            current = st.id;
          }
        }
      }
      setActiveStageId(current);

      setVisitedStages((prev) => {
        if (prev.includes(current)) return prev;
        const next = [...prev, current];
        if (next.length === STAGES.length) {
          unlockBadge('explorer');
        }
        return next;
      });

      clearTimeout(hopTimeout);
      hopTimeout = setTimeout(() => setCatHopping(false), 260);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      clearTimeout(hopTimeout);
    };
  }, [screen, fastMode, unlockBadge]);

  const handleWarpTo = useCallback(
    (targetId) => {
      playSfx('warp');
      if (targetId === 'finish') {
        setScreen('finish');
        if (!victoryPlayed) {
          setVictoryPlayed(true);
          setTimeout(() => playSfx('victory'), 240);
        }
        return;
      }

      setIsWarping(true);
      setTimeout(() => setIsWarping(false), 360);

      setVisitedStages((prev) => {
        if (prev.includes(targetId)) return prev;
        const next = [...prev, targetId];
        if (next.length === STAGES.length) {
          unlockBadge('explorer');
        }
        return next;
      });

      const el = stageRefs.current[targetId];
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 178;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
    },
    [playSfx, victoryPlayed, unlockBadge]
  );

  // Router untuk merender 5 Bab Konten dari PortfolioSections.jsx
  const renderNodeContent = (id) => {
    if (id === 'tentang') return <TentangSection />;
    if (id === 'proyek') {
      return (
        <ProyekSection
          missionId={missionId}
          fastMode={fastMode}
          activeMissionTitle={activeMissionObj.title}
          sortedProjects={sortedProjects}
          selectedProjectObj={selectedProjectObj}
          setSelectedProjectId={setSelectedProjectId}
          hoveredProjectId={hoveredProjectId}
          setHoveredProjectId={setHoveredProjectId}
          projectCardTilt={projectCardTilt}
          setProjectCardTilt={setProjectCardTilt}
          projectFilter={projectFilter}
          setProjectFilter={setProjectFilter}
          selectedSkill={selectedSkill}
          setSelectedSkill={setSelectedSkill}
          openProjectModal={openProjectModal}
          playSfx={playSfx}
        />
      );
    }
    if (id === 'skill') {
      return (
        <SkillSection
          selectedSkill={selectedSkill}
          setSelectedSkill={setSelectedSkill}
          skillMatchedCount={skillMatchedCount}
          jumpToWorldStage={jumpToWorldStage}
          playSfx={playSfx}
          showToast={showToast}
        />
      );
    }
    if (id === 'sertifikat') {
      return (
        <SertifikatSection
          certCategories={certCategories}
          certFilter={certFilter}
          setCertFilter={setCertFilter}
          filteredCertificates={filteredCertificates}
          setActiveCert={setActiveCert}
          playSfx={playSfx}
        />
      );
    }
    return (
      <KontakSection
        copiedField={copiedField}
        copyToClipboard={copyToClipboard}
        mailtoUrl={mailtoUrl}
      />
    );
  };

  /* --------------------------------------------------------------------------
     MAIN RENDER
  -------------------------------------------------------------------------- */
  return (
    <div
      ref={rootRef}
      data-theme={theme}
      className="builtbyl-root min-h-screen relative selection:bg-[#FF6F91] selection:text-white flex flex-col"
    >
      {/* LIVING PIXEL SKY & 3-TIER PARALLAX CLOUDS BACKGROUND */}
      <LivingPixelSky theme={theme} paused={skyPaused} />

      {/* ====================================================================
          HEADER
      ==================================================================== */}
      <header
        className="sticky top-0 z-40 border-b backdrop-blur-md"
        style={{
          borderColor: 'color-mix(in srgb, var(--line) 75%, transparent)',
          background: 'color-mix(in srgb, var(--bg) 76%, transparent)',
        }}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                playSfx('chime');
                setFastMode(false);
                setScreen('intro');
              }}
              className="px-font font-bold text-xl sm:text-2xl tracking-tight inline-flex items-center gap-2 group"
            >
              <span
                className="w-2.5 h-2.5 rounded-[3px] inline-block transition-transform group-hover:rotate-45"
                style={{
                  background: 'var(--a)',
                  boxShadow: '0 0 10px color-mix(in srgb, var(--a) 70%, transparent)',
                }}
                aria-hidden="true"
              />
              <span>
                Built<span style={{ color: 'var(--a)' }}>By</span>L
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                playSfx('chime');
                setCareerOpen((v) => !v);
              }}
              className="hidden sm:inline-flex items-center gap-2 text-xs px-3 py-1 rounded-full border font-medium transition-colors"
              style={{
                borderColor: careerOpen ? 'var(--b)' : 'var(--line)',
                background: careerOpen
                  ? 'color-mix(in srgb, var(--b) 14%, var(--bg2))'
                  : 'color-mix(in srgb, var(--bg2) 85%, transparent)',
                color: careerOpen ? 'var(--b)' : 'var(--mute)',
              }}
              title="Klik untuk ubah status karier"
            >
              <span className="relative flex h-2 w-2">
                {careerOpen && (
                  <span
                    className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                    style={{ background: 'var(--b)' }}
                  />
                )}
                <span
                  className="relative inline-flex rounded-full h-2 w-2"
                  style={{ background: careerOpen ? 'var(--b)' : 'var(--mute)' }}
                />
              </span>
              <span>{careerOpen ? 'Terbuka untuk Magang Sem. 6' : 'Fokus Studi & Proyek'}</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                playSfx('chime');
                setSkyPaused((p) => !p);
                showToast(skyPaused ? 'Animasi langit kembali berjalan' : 'Animasi langit dijeda');
              }}
              className="ghost !p-2"
              aria-label={skyPaused ? 'Jalankan Animasi Langit' : 'Jeda Animasi Langit'}
              title={skyPaused ? 'Jalankan Animasi Langit' : 'Jeda Animasi Langit'}
              style={{
                borderColor: skyPaused ? 'var(--a)' : undefined,
                color: skyPaused ? 'var(--a)' : undefined,
              }}
            >
              {skyPaused ? <CloudOff className="w-4 h-4" /> : <Cloud className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setSoundOn((s) => !s)}
              className="ghost !p-2"
              aria-label={soundOn ? 'Matikan Efek Suara' : 'Nyalakan Efek Suara'}
              title={soundOn ? 'SFX 8-Bit Aktif' : 'SFX 8-Bit Dimatikan'}
            >
              {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => {
                playSfx('chime');
                setTheme((t) => (t === 'dark' ? 'light' : 'dark'));
              }}
              className="ghost !p-2"
              aria-label={
                theme === 'dark' ? 'Ubah ke Langit Siang (Terang)' : 'Ubah ke Langit Malam (Gelap)'
              }
              title={theme === 'dark' ? 'Langit Siang (Terang)' : 'Langit Malam (Gelap)'}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={handleDownloadCV}
              className="ghost text-xs sm:text-sm inline-flex items-center gap-1.5"
            >
              <Download className="w-4 h-4" style={{ color: 'var(--a)' }} />
              <span className="hidden sm:inline">Unduh CV</span>
            </button>

            <button
              type="button"
              onClick={() => {
                playSfx('chime');
                setFastMode((f) => {
                  const next = !f;
                  if (next) {
                    setMissionId('all');
                    setProjectFilter('all');
                  }
                  return next;
                });
              }}
              className="ghost text-xs sm:text-sm font-semibold"
              style={{
                borderColor: fastMode ? 'var(--a)' : 'var(--line)',
                color: fastMode ? 'var(--a)' : 'var(--ink)',
              }}
            >
              {fastMode ? 'Kembali ke Game' : 'Mode Cepat'}
            </button>
          </div>
        </div>
      </header>

      {/* ====================================================================
          MAIN CONTENT AREA
      ==================================================================== */}
      <main className="relative z-10 flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* ------------------------------------------------------------------
            SCREEN 1: INTRO / LIVING PIXEL SKY LANDING HERO
        ------------------------------------------------------------------ */}
        {!fastMode && screen === 'intro' && (
          <div className="screen-fade min-h-[76vh] flex flex-col justify-center items-center text-center gap-6 sm:gap-7 py-2 sm:py-4">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <div
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-medium backdrop-blur-md"
                style={{
                  borderColor: 'color-mix(in srgb, var(--b) 50%, var(--line))',
                  background: 'color-mix(in srgb, var(--bg2) 82%, transparent)',
                  color: 'var(--b)',
                }}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span className="px-font tracking-wider">ARCADE PORTFOLIO · HERLINA SAFITRI</span>
              </div>

              <span
                className="sm:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[11px] font-medium backdrop-blur-md"
                style={{
                  borderColor: 'var(--a)',
                  background: 'color-mix(in srgb, var(--bg2) 82%, transparent)',
                  color: 'var(--a)',
                }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full animate-pulse"
                  style={{ background: 'var(--a)' }}
                />
                <span>{careerOpen ? 'Siap Magang Sem. 6' : 'Fokus Studi'}</span>
              </span>
            </div>

            <section className="hero-diorama-stage w-full max-w-3xl px-5 sm:px-9 pt-7 sm:pt-9 pb-6 sm:pb-8 flex flex-col items-center gap-5">
              <span
                className="pointer-events-none absolute top-3 left-3 w-3 h-3 border-t-2 border-l-2 rounded-tl-[4px]"
                style={{ borderColor: 'var(--b)' }}
                aria-hidden="true"
              />
              <span
                className="pointer-events-none absolute top-3 right-3 w-3 h-3 border-t-2 border-r-2 rounded-tr-[4px]"
                style={{ borderColor: 'var(--a)' }}
                aria-hidden="true"
              />
              <span
                className="pointer-events-none absolute bottom-3 left-3 w-3 h-3 border-b-2 border-l-2 rounded-bl-[4px]"
                style={{ borderColor: 'var(--a)' }}
                aria-hidden="true"
              />
              <span
                className="pointer-events-none absolute bottom-3 right-3 w-3 h-3 border-b-2 border-r-2 rounded-br-[4px]"
                style={{ borderColor: 'var(--b)' }}
                aria-hidden="true"
              />

              <div className="flex flex-col items-center gap-3">
                {/* Hero Cat Quote Bubble (muncul mekar dari arah kucing saat disentuh) */}
                {heroCatQuoteIdx >= 0 && (
                  <div
                    key={heroCatTapCount}
                    className="cat-quote-bubble px-4 py-2.5 rounded-2xl border text-xs sm:text-[13px] max-w-md relative space-y-1"
                    style={{
                      borderColor: 'color-mix(in srgb, var(--b) 60%, var(--line))',
                      background: 'color-mix(in srgb, var(--bg) 88%, transparent)',
                      color: 'var(--ink)',
                    }}
                  >
                    <div className="leading-relaxed">{HERO_CAT_QUOTES[heroCatQuoteIdx]}</div>
                    <div className="px-font text-[10px] tracking-wider inline-flex items-center gap-1.5" style={{ color: 'var(--b)' }}>
                      <span>QUOTE {heroCatQuoteIdx + 1}/{HERO_CAT_QUOTES.length} · SENTUH KUCING LAGI</span>
                      <PawPrint className="w-3 h-3 shrink-0" />
                    </div>
                    <span
                      className="absolute left-1/2 -bottom-1.5 -translate-x-1/2 w-2.5 h-2.5 rotate-45 border-r border-b"
                      style={{
                        borderColor: 'color-mix(in srgb, var(--b) 60%, var(--line))',
                        background: 'color-mix(in srgb, var(--bg) 96%, transparent)',
                      }}
                      aria-hidden="true"
                    />
                  </div>
                )}

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      playSfx('jump');
                      setHeroCatTapCount((c) => c + 1);
                      setHeroCatJump(true);
                      setHeroCatQuoteIdx((i) => (i < 0 ? 0 : (i + 1) % HERO_CAT_QUOTES.length));
                      if (heroCatTimerRef.current) clearTimeout(heroCatTimerRef.current);
                      heroCatTimerRef.current = setTimeout(() => setHeroCatJump(false), 620);
                    }}
                    className="group relative flex flex-col items-center rounded-2xl p-2 pt-3 transition-transform hover:scale-105"
                    aria-label="Sentuh maskot kucing piksel BuiltByL untuk menampilkan quotes"
                    title="Sentuh kucing piksel untuk memunculkan quotes!"
                  >
                    {/* Bubble Chat Petunjuk "Sentuh aku!" di atas ikon kucing */}
                    <span
                      key={heroCatQuoteIdx < 0 ? 'untouched' : 'touched'}
                      className={`px-font absolute -top-5 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] sm:text-[11px] font-bold px-2.5 py-1 rounded-full border shadow-md transition-colors ${
                        heroCatQuoteIdx < 0
                          ? 'cat-prompt-float'
                          : 'cat-prompt-pop opacity-85 group-hover:opacity-100'
                      }`}
                      style={{
                        borderColor: heroCatQuoteIdx < 0 ? 'var(--a)' : 'var(--b)',
                        background:
                          heroCatQuoteIdx < 0
                            ? 'var(--a)'
                            : 'color-mix(in srgb, var(--bg) 92%, transparent)',
                        color: heroCatQuoteIdx < 0 ? '#FFFFFF' : 'var(--b)',
                      }}
                    >
                      <span className="inline-flex items-center gap-1">
                        <PawPrint className="w-3 h-3 shrink-0" />
                        <span>{heroCatQuoteIdx < 0 ? 'Sentuh aku!' : 'Sentuh lagi!'}</span>
                      </span>
                      <span
                        className="absolute left-1/2 -bottom-1 -translate-x-1/2 w-2 h-2 rotate-45 border-r border-b"
                        style={{
                          borderColor: heroCatQuoteIdx < 0 ? 'var(--a)' : 'var(--b)',
                          background:
                            heroCatQuoteIdx < 0
                              ? 'var(--a)'
                              : 'color-mix(in srgb, var(--bg) 96%, transparent)',
                        }}
                        aria-hidden="true"
                      />
                    </span>

                    {/* Partikel Sparkle & Hati Piksel saat Kucing Disentuh */}
                    {heroCatTapCount > 0 && heroCatJump && (
                      <div key={`burst-${heroCatTapCount}`} className="pointer-events-none absolute inset-0" aria-hidden="true">
                        {[
                          { char: '♥', bx: '-36px', by: '-30px', brot: '-18deg', color: '#FF4D8D', delay: '0ms', size: 'text-sm' },
                          { char: '✦', bx: '38px', by: '-34px', brot: '24deg', color: '#38F2E6', delay: '30ms', size: 'text-xs' },
                          { char: '★', bx: '-42px', by: '-6px', brot: '-30deg', color: '#FFD166', delay: '50ms', size: 'text-[11px]' },
                          { char: '✦', bx: '42px', by: '-4px', brot: '32deg', color: '#FF8AB5', delay: '20ms', size: 'text-xs' },
                          { char: '▪', bx: '-16px', by: '-44px', brot: '-10deg', color: '#38F2E6', delay: '40ms', size: 'text-[10px]' },
                          { char: '▪', bx: '18px', by: '-46px', brot: '16deg', color: '#FFD166', delay: '60ms', size: 'text-[10px]' },
                        ].map((p, idx) => (
                          <span
                            key={idx}
                            className={`cat-burst-particle px-font font-bold ${p.size}`}
                            style={{
                              color: p.color,
                              '--bx': p.bx,
                              '--by': p.by,
                              '--brot': p.brot,
                              '--bdelay': p.delay,
                            }}
                          >
                            {p.char}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Ikon Kucing dengan Transisi Squash-and-Stretch Jump */}
                    <div
                      key={heroCatJump ? `jump-${heroCatTapCount}` : 'idle'}
                      className={heroCatJump ? 'cat-squash-jump' : 'cat-hop'}
                    >
                      <PixelCatSVG className="w-16 h-16 sm:w-20 sm:h-20 drop-shadow-[0_8px_14px_rgba(0,0,0,0.35)]" />
                    </div>

                    {/* Bayangan Kucing Dinamis + Pijakan Rumput Responsif */}
                    <div
                      key={heroCatJump ? `ped-${heroCatTapCount}` : 'ped-idle'}
                      className={`relative flex flex-col items-center ${heroCatJump ? 'cat-pedestal-bounce' : ''}`}
                    >
                      <span
                        className={`block w-10 h-1.5 -mb-0.5 rounded-full bg-black/40 ${
                          heroCatJump ? 'cat-shadow-jump' : 'opacity-35'
                        }`}
                        aria-hidden="true"
                      />
                      <div className="w-16 h-2.5 rounded-sm bg-[#22C55E] border-t-2 border-[#86EFAC] shadow-[0_3px_0_#15803D]" />
                      <div className="w-12 h-1.5 rounded-b-sm bg-[#6D4532]" />
                    </div>
                  </button>

                  <div className="text-center sm:text-left space-y-1.5">
                    <h1 className="px-font hero-arcade-title font-bold text-6xl sm:text-7xl lg:text-8xl tracking-tight leading-none">
                      Built<span style={{ color: 'var(--a)' }}>By</span>L
                    </h1>
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                      <span
                        className="px-font text-xs sm:text-sm font-bold px-2.5 py-0.5 rounded-md border"
                        style={{
                          borderColor: 'color-mix(in srgb, var(--a) 55%, var(--line))',
                          background: 'color-mix(in srgb, var(--a) 14%, transparent)',
                          color: 'var(--a)',
                        }}
                      >
                        Fullstack Developer
                      </span>
                      <span className="px-font text-xs" style={{ color: 'var(--mute)' }}>
                        ×
                      </span>
                      <span
                        className="px-font text-xs sm:text-sm font-bold px-2.5 py-0.5 rounded-md border"
                        style={{
                          borderColor: 'color-mix(in srgb, var(--b) 55%, var(--line))',
                          background: 'color-mix(in srgb, var(--b) 14%, transparent)',
                          color: 'var(--b)',
                        }}
                      >
                        System Analyst
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="w-full max-w-lg space-y-3 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    playSfx('start');
                    setScreen('mission');
                  }}
                  className="game-transition-btn"
                >
                  <div className="space-y-0.5">
                    <div className="px-font text-[11px] uppercase tracking-wider text-white/90">
                      STEP 01 // MULAI PETUALANGAN INTERAKTIF
                    </div>
                    <div className="px-font text-2xl sm:text-3xl font-bold flex items-center gap-2">
                      <Play className="w-5 h-5 fill-current" />
                      <span>Press Start</span>
                    </div>
                  </div>
                  <span className="game-transition-arrow" aria-hidden="true">
                    <ChevronRight className="w-6 h-6" />
                  </span>
                </button>

                <div className="flex flex-wrap items-center justify-center gap-2 pt-0.5">
                  <button
                    type="button"
                    onClick={() => {
                      playSfx('chime');
                      setMissionId('all');
                      setProjectFilter('all');
                      setFastMode(true);
                    }}
                    className="ghost text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5"
                    style={{ borderColor: 'var(--b)', color: 'var(--b)' }}
                  >
                    <Zap className="w-3.5 h-3.5" />
                    <span>Mode Cepat (Recruiter)</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleDownloadCV}
                    className="ghost text-xs sm:text-sm inline-flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" style={{ color: 'var(--a)' }} />
                    <span>Unduh CV</span>
                  </button>

                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="ghost !p-2 inline-flex items-center justify-center"
                    aria-label="Buka GitHub Herlina Safitri"
                    title="GitHub"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </a>

                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="ghost !p-2 inline-flex items-center justify-center"
                    aria-label="Buka LinkedIn Herlina Safitri"
                    title="LinkedIn"
                  >
                    <LinkedinIcon className="w-4 h-4" style={{ color: 'var(--b)' }} />
                  </a>
                </div>

                <div
                  className="text-xs px-3 py-1.5 rounded-lg border inline-flex items-center gap-1.5"
                  style={{
                    borderColor: 'color-mix(in srgb, var(--b) 40%, var(--line))',
                    background: 'color-mix(in srgb, var(--b) 10%, var(--bg))',
                    color: 'var(--ink)',
                  }}
                >
                  <Zap className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--b)' }} />
                  <span>
                    Buru-buru? Pilih <strong style={{ color: 'var(--b)' }}>Mode Cepat</strong> untuk melihat ringkasan dalam 1 halaman.
                  </span>
                </div>
              </div>
            </section>

            <div className="w-full max-w-3xl grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'IPK Akademik', value: '3,79', sub: 'S1 Informatika Sem. 5', accent: 'var(--b)' },
                { label: 'Studi Kasus', value: `${PROJECTS.length} Proyek`, sub: 'Freelance & Akademik', accent: 'var(--a)' },
                { label: 'Keahlian Inti', value: 'Dual Role', sub: 'System Analyst + Dev', accent: 'var(--b)' },
                { label: 'Pengalaman UI', value: '5 Stage', sub: 'Quest + Mode Cepat', accent: 'var(--a)' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="panel-box px-3.5 py-3 text-left flex flex-col justify-between gap-0.5"
                >
                  <span
                    className="px-font text-[10px] uppercase tracking-wider"
                    style={{ color: 'var(--mute)' }}
                  >
                    {item.label}
                  </span>
                  <span
                    className="px-font text-xl sm:text-2xl font-bold leading-tight"
                    style={{ color: item.accent }}
                  >
                    {item.value}
                  </span>
                  <span className="text-[11px] leading-snug" style={{ color: 'var(--mute)' }}>
                    {item.sub}
                  </span>
                </div>
              ))}
            </div>

            <div className="w-full max-w-3xl panel-box px-4 sm:px-5 py-3.5 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                <span
                  className="px-font uppercase tracking-wider font-bold"
                  style={{ color: 'var(--b)' }}
                >
                  PETA PETUALANGAN · LOMPAT LANGSUNG KE STAGE
                </span>
                <span style={{ color: 'var(--mute)' }}>Lompat langsung ke bagian yang diinginkan</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {STAGES.map((st, idx) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => jumpToWorldStage(st.id)}
                    className={`tilt-card rounded-xl px-3 py-2 border text-left flex items-center gap-2 transition-colors ${
                      idx === STAGES.length - 1 ? 'col-span-2 sm:col-span-1' : ''
                    }`}
                    style={{
                      borderColor: 'var(--line)',
                      background: 'color-mix(in srgb, var(--bg) 72%, transparent)',
                    }}
                  >
                    <span className="text-base leading-none">{st.icon}</span>
                    <div className="min-w-0">
                      <div className="px-font text-[10px] leading-none" style={{ color: 'var(--a)' }}>
                        0{idx + 1}
                      </div>
                      <div className="px-font text-xs font-bold truncate">{st.label}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------------
            SCREEN 2: PROFIL RINGKAS + PILIH PERAN (CLEAN & RAMAH AWAM)
        ------------------------------------------------------------------ */}
        {!fastMode && screen === 'mission' && (
          <div className="screen-fade space-y-5">
            <section className="panel-box p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <div
                  className="relative w-14 sm:w-16 aspect-[3/4] rounded-2xl border flex items-center justify-center shrink-0 overflow-hidden shadow-sm"
                  style={{
                    borderColor: 'color-mix(in srgb, var(--b) 25%, var(--line))',
                    background: 'color-mix(in srgb, var(--bg2) 60%, transparent)',
                  }}
                >
                  {PROFILE.photo ? (
                    <>
                      <img
                        src={PROFILE.photo}
                        alt={`Foto ${PROFILE.name}`}
                        decoding="async"
                        className="w-full h-full object-cover object-top block"
                        style={{ imageRendering: 'auto' }}
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-2xl"
                        style={{
                          boxShadow: 'inset 0 0 12px color-mix(in srgb, var(--bg) 35%, transparent)',
                          background: 'linear-gradient(to top, color-mix(in srgb, var(--bg) 28%, transparent) 0%, transparent 28%)',
                        }}
                      />
                    </>
                  ) : (
                    <PixelCatSVG className="w-10 h-10" />
                  )}
                </div>
                <div className="min-w-0">
                  <h2 className="px-font text-xl sm:text-2xl font-bold leading-tight truncate">
                    {PROFILE.name}
                  </h2>
                  <p className="text-xs sm:text-sm truncate" style={{ color: 'var(--mute)' }}>
                    {PROFILE.major} · {PROFILE.university}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="px-font text-xs px-2.5 py-1 rounded-full border font-bold"
                  style={{
                    borderColor: 'var(--b)',
                    background: 'color-mix(in srgb, var(--b) 12%, var(--bg))',
                    color: 'var(--b)',
                  }}
                >
                  {PROJECTS.length} Proyek Nyata
                </span>
                <span
                  className="px-font text-xs px-2.5 py-1 rounded-full border font-bold"
                  style={{
                    borderColor: 'var(--a)',
                    background: 'color-mix(in srgb, var(--a) 12%, var(--bg))',
                    color: 'var(--a)',
                  }}
                >
                  IPK {PROFILE.gpa}
                </span>
              </div>
            </section>

            <section className="space-y-3.5">
              <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                  <div className="px-font text-xs uppercase tracking-wider" style={{ color: 'var(--a)' }}>
                    PILIH PERAN
                  </div>
                  <h2 className="px-font text-2xl sm:text-3xl font-bold">
                    Pilih Fokus Portofolio
                  </h2>
                </div>
                <div
                  className="text-xs px-3 py-1.5 rounded-lg border inline-flex items-center gap-1.5"
                  style={{
                    borderColor: 'color-mix(in srgb, var(--a) 45%, var(--line))',
                    background: 'color-mix(in srgb, var(--a) 10%, var(--bg2))',
                    color: 'var(--ink)',
                  }}
                >
                  <strong style={{ color: 'var(--a)' }}>Langkah:</strong>
                  <span>Pilih 1 peran di bawah, lalu klik Mulai Petualangan.</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {MISSIONS.map((m) => {
                  const selected = missionId === m.id;
                  const isHovered = hoveredMissionId === m.id;
                  const activeTilt = cardTilt.id === m.id ? cardTilt : null;
                  const matchedProjects =
                    m.id === 'all'
                      ? PROJECTS
                      : PROJECTS.filter((p) => p.categories.includes(m.id));
                  const isAllCard = m.id === 'all';

                  const handleCardMouseMove = (e) => {
                    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
                    const rect = e.currentTarget.getBoundingClientRect();
                    const px = (e.clientX - rect.left) / rect.width;
                    const py = (e.clientY - rect.top) / rect.height;
                    setCardTilt({
                      id: m.id,
                      rx: (0.5 - py) * 7,
                      ry: (px - 0.5) * 7,
                      gx: Math.round(px * 100),
                      gy: Math.round(py * 100),
                    });
                  };

                  const handleCardMouseLeave = () => {
                    setHoveredMissionId(null);
                    setCardTilt({ id: null, rx: 0, ry: 0, gx: 50, gy: 50 });
                  };

                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        playSfx('chime');
                        setMissionId(m.id);
                      }}
                      onDoubleClick={() => {
                        setMissionId(m.id);
                        handleLaunchQuest();
                      }}
                      onMouseEnter={() => setHoveredMissionId(m.id)}
                      onMouseMove={handleCardMouseMove}
                      onMouseLeave={handleCardMouseLeave}
                      className={`class-loadout-card panel-box p-4 sm:p-5 text-left flex flex-col justify-between gap-3.5 ${
                        isAllCard ? 'md:col-span-2 md:flex-row md:items-center md:gap-6' : ''
                      } ${selected ? 'is-selected' : ''}`}
                      style={{
                        '--cgx': `${activeTilt ? activeTilt.gx : 50}%`,
                        '--cgy': `${activeTilt ? activeTilt.gy : 50}%`,
                        '--glow-c': selected ? 'var(--a)' : 'var(--b)',
                        borderColor: selected ? 'var(--a)' : isHovered ? 'var(--b)' : 'var(--line)',
                        transform: activeTilt
                          ? `perspective(900px) rotateX(${activeTilt.rx}deg) rotateY(${activeTilt.ry}deg) translateY(-3px)`
                          : selected
                          ? 'translateY(-2px)'
                          : 'none',
                        boxShadow: selected
                          ? '0 0 0 2px color-mix(in srgb, var(--a) 38%, transparent), 0 16px 32px -14px color-mix(in srgb, var(--a) 45%, transparent)'
                          : isHovered
                          ? '0 14px 28px -14px color-mix(in srgb, var(--b) 40%, transparent)'
                          : undefined,
                      }}
                    >
                      <div className={`space-y-2.5 relative z-10 ${isAllCard ? 'flex-1' : 'w-full'}`}>
                        <div className="flex items-start justify-between gap-2.5">
                          <div className="flex items-center gap-3 min-w-0">
                            <span
                              className={`w-10 h-10 rounded-xl border flex items-center justify-center text-lg shrink-0 transition-transform duration-300 ${
                                selected || isHovered ? 'scale-105' : ''
                              }`}
                              style={{
                                borderColor: selected ? 'var(--a)' : 'var(--line)',
                                background: selected
                                  ? 'color-mix(in srgb, var(--a) 18%, var(--bg))'
                                  : 'var(--bg)',
                              }}
                            >
                              {m.emoji}
                            </span>
                            <div className="min-w-0">
                              <div className="px-font text-lg sm:text-xl font-bold leading-tight">
                                {m.title}
                              </div>
                              <div
                                className="px-font text-[11px] uppercase tracking-wider mt-0.5"
                                style={{ color: selected ? 'var(--a)' : 'var(--b)' }}
                              >
                                {matchedProjects.length} Proyek Ditampilkan
                              </div>
                            </div>
                          </div>

                          <div className="shrink-0">
                            {selected && (
                              <span
                                className="px-font text-[10px] px-2.5 py-1 rounded-full font-bold flex items-center gap-1"
                                style={{ background: 'var(--a)', color: '#FFFFFF' }}
                              >
                                <Check className="w-3 h-3 shrink-0" />
                                <span>TERPILIH</span>
                              </span>
                            )}
                          </div>
                        </div>

                        <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--mute)' }}>
                          {m.desc}
                        </p>
                      </div>

                      <div
                        className={`relative z-10 ${
                          isAllCard
                            ? 'pt-3 border-t md:pt-0 md:border-t-0 md:border-l md:pl-5 md:w-72 shrink-0 space-y-2'
                            : 'w-full pt-3 border-t space-y-2'
                        }`}
                        style={{
                          borderColor: selected
                            ? 'color-mix(in srgb, var(--a) 40%, var(--line))'
                            : 'color-mix(in srgb, var(--line) 70%, transparent)',
                        }}
                      >
                        <div
                          className="px-font text-[10px] uppercase tracking-wider"
                          style={{ color: 'var(--mute)' }}
                        >
                          {isAllCard ? 'Mencakup Seluruh Bidang' : 'Daftar Proyek di Peran Ini'}
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {isAllCard
                            ? m.signatureTools.map((tool) => (
                                <span
                                  key={tool}
                                  className="text-[11px] px-2.5 py-0.5 rounded-md border"
                                  style={{
                                    borderColor: selected
                                      ? 'color-mix(in srgb, var(--a) 45%, var(--line))'
                                      : 'var(--line)',
                                    background: 'var(--bg)',
                                    color: selected ? 'var(--ink)' : 'var(--mute)',
                                  }}
                                >
                                  {tool}
                                </span>
                              ))
                            : matchedProjects.map((p) => (
                                <span
                                  key={p.id}
                                  className="text-[11px] px-2.5 py-0.5 rounded-md border"
                                  style={{
                                    borderColor: selected
                                      ? 'color-mix(in srgb, var(--a) 45%, var(--line))'
                                      : 'var(--line)',
                                    background: 'var(--bg)',
                                    color: selected ? 'var(--ink)' : 'var(--mute)',
                                  }}
                                >
                                  {p.title.split('–')[0].split('(')[0].split(':')[0].trim()}
                                </span>
                              ))}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="pt-2 space-y-2.5">
                <button type="button" onClick={handleLaunchQuest} className="game-transition-btn">
                  <div className="space-y-0.5">
                    <div className="px-font text-[11px] uppercase tracking-wider text-white/85">
                      PERAN TERPILIH: {activeMissionObj.title}
                    </div>
                    <div className="px-font text-xl sm:text-2xl font-bold flex items-center gap-2">
                      <Play className="w-5 h-5 fill-current" />
                      <span>Mulai Jelajahi Portofolio</span>
                    </div>
                  </div>
                  <span className="game-transition-arrow" aria-hidden="true">
                    <ChevronRight className="w-6 h-6" />
                  </span>
                </button>

                <div
                  className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs"
                  style={{ color: 'var(--mute)' }}
                >
                  <span>
                    Atau tekan{' '}
                    <kbd
                      className="px-1.5 py-0.5 rounded border text-[10px]"
                      style={{ borderColor: 'var(--line)', background: 'var(--bg2)' }}
                    >
                      Enter
                    </kbd>{' '}
                    untuk langsung memulai
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      playSfx('chime');
                      setScreen('world');
                    }}
                    className="underline font-semibold transition-opacity hover:opacity-80 inline-flex items-center gap-1"
                    style={{ color: 'var(--b)' }}
                  >
                    <span>Buka portofolio tanpa mini-game</span>
                    <ChevronRight className="w-3.5 h-3.5 shrink-0" />
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ------------------------------------------------------------------
            SCREEN 3: MARIO-STYLE MINI-RUNNER (PIXEL CAT + WOODEN LOG + HOUSE)
        ------------------------------------------------------------------ */}
        {!fastMode && screen === 'runner' && (
          <div className="screen-fade space-y-5 max-w-3xl mx-auto">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="px-font text-xs uppercase tracking-wider" style={{ color: 'var(--a)' }}>
                  OPENING STAGE // LOMPATI BATANG KAYU MENUJU RUMAH
                </div>
                <h2 className="px-font text-2xl sm:text-3xl font-bold">
                  Misi: {activeMissionObj.title}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div
                  className="px-font text-xs px-3 py-1 rounded-full border inline-flex items-center gap-1.5"
                  style={{
                    borderColor: runnerGameOver ? 'var(--a)' : 'var(--line)',
                    background: 'var(--bg2)',
                  }}
                  aria-label={`Sisa nyawa ${Math.max(0, MAX_RUNNER_TRIPS - runnerTrips)} dari ${MAX_RUNNER_TRIPS}`}
                >
                  {Array.from({ length: MAX_RUNNER_TRIPS }).map((_, idx) => {
                    const alive = idx < MAX_RUNNER_TRIPS - runnerTrips;
                    return (
                      <Heart
                        key={idx}
                        className="w-3.5 h-3.5 shrink-0 transition-opacity"
                        fill={alive ? 'currentColor' : 'none'}
                        style={{
                          color: alive ? 'var(--a)' : 'var(--mute)',
                          opacity: alive ? 1 : 0.35,
                        }}
                      />
                    );
                  })}
                </div>

                <span
                  className="px-font text-xs px-3 py-1 rounded-full border min-w-[162px] inline-flex items-center justify-center gap-1.5"
                  style={{
                    borderColor: runnerGameOver ? 'var(--a)' : 'var(--b)',
                    color: runnerGameOver ? 'var(--a)' : 'var(--b)',
                    background: 'var(--bg2)',
                  }}
                >
                  {runnerGameOver ? (
                    <>
                      <Skull className="w-3.5 h-3.5 shrink-0" />
                      <span>GAME OVER ({runnerTrips}/{MAX_RUNNER_TRIPS})</span>
                    </>
                  ) : runnerTrips === 0 ? (
                    <>
                      <Star className="w-3 h-3 fill-current shrink-0" />
                      <span>PERFECT RUN AKTIF</span>
                    </>
                  ) : (
                    <span>Tersandung: {runnerTrips}/{MAX_RUNNER_TRIPS}</span>
                  )}
                </span>
              </div>
            </div>

            <div
              onClick={runnerGameOver ? undefined : triggerJump}
              role="button"
              tabIndex={0}
              aria-label="Area mini-game lompat batang kayu"
              className={`relative h-64 sm:h-72 rounded-2xl border-2 overflow-hidden select-none ${
                runnerGameOver ? 'cursor-default' : 'cursor-pointer'
              }`}
              style={{
                borderColor: runnerGameOver ? 'var(--a)' : 'var(--line)',
                background:
                  theme === 'dark'
                    ? 'linear-gradient(180deg, #131130 0%, #241F54 68%, #2E296B 100%)'
                    : 'linear-gradient(180deg, #CFE9FF 0%, #E7F5FF 70%, #F4FBFF 100%)',
              }}
            >
              {theme === 'dark' && (
                <>
                  <div className="absolute top-6 left-[12%] w-1 h-1 bg-[#FFF8E7]" />
                  <div className="absolute top-12 left-[38%] w-1 h-1 bg-[#38F2E6]" />
                  <div className="absolute top-7 left-[68%] w-1.5 h-1.5 bg-[#FF4D8D]" />
                  <div className="absolute top-16 left-[84%] w-1 h-1 bg-white/80" />
                </>
              )}

              <div className="absolute top-6 left-[14%] opacity-75 pointer-events-none">
                <PixelCloudSVG variant="puff" theme={theme} className="w-16 h-auto" />
              </div>
              <div className="absolute top-10 left-[56%] opacity-80 pointer-events-none">
                <PixelCloudSVG variant="wide" theme={theme} className="w-24 h-auto" />
              </div>

              <div className="absolute bottom-[36px] left-[22%] opacity-85" aria-hidden="true">
                <div className="w-8 h-8 rounded-sm bg-[#22C55E] mx-auto border-b-4 border-[#15803D]" />
                <div className="w-2.5 h-5 bg-[#7C4A21] mx-auto" />
              </div>
              <div className="absolute bottom-[36px] left-[72%] opacity-85" aria-hidden="true">
                <div className="w-9 h-9 rounded-sm bg-[#16A34A] mx-auto border-b-4 border-[#14532D]" />
                <div className="w-2.5 h-6 bg-[#7C4A21] mx-auto" />
              </div>

              <div
                className="absolute bottom-[33px] -translate-x-1/2 z-10 flex flex-col items-center"
                style={{ left: '52%' }}
              >
                <span className="px-font text-[10px] mb-1 px-1.5 py-0.5 rounded bg-black/50 text-[#FDE047]">
                  LOMPAT!
                </span>
                <PixelLogSVG className="w-8 h-6" />
              </div>

              <div
                className="absolute bottom-[34px] -translate-x-1/2 z-10 flex flex-col items-center"
                style={{ left: '88%' }}
              >
                <span
                  className="px-font text-[10px] mb-0.5 px-1.5 py-0.5 rounded text-white font-bold"
                  style={{ background: 'var(--a)' }}
                >
                  HOME
                </span>
                <PixelHouseSVG className="w-14 h-14 sm:w-16 sm:h-16" />
              </div>

              <div
                className="absolute z-20 -translate-x-1/2 flex flex-col items-center"
                style={{
                  left: `${runnerX}%`,
                  bottom: `${runnerGameOver ? 30 : 35 + runnerY}px`,
                }}
              >
                {runnerGameOver && (
                  <span className="px-font text-[10px] text-[#FDE047] mb-0.5 tracking-widest">
                    ✦ ✕ ✦
                  </span>
                )}
                <PixelCatSVG
                  knockedOut={runnerGameOver}
                  className={`w-12 h-12 ${!runnerGameOver && runnerY === 0 ? 'cat-hop' : ''}`}
                />
              </div>

              {/* Retro Game Over Overlay saat 3x tersandung */}
              {runnerGameOver && (
                <div
                  className="screen-fade absolute inset-0 z-30 flex items-center justify-center p-4"
                  style={{ background: 'rgba(10, 9, 28, 0.72)', backdropFilter: 'blur(3px)' }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <div
                    className="panel-box px-5 py-4 max-w-md w-full text-center space-y-3"
                    style={{ borderColor: 'var(--a)' }}
                  >
                    <div className="space-y-1">
                      <div
                        className="px-font text-2xl sm:text-3xl font-bold inline-flex items-center justify-center gap-2"
                        style={{ color: 'var(--a)' }}
                      >
                        <Skull className="w-6 h-6 shrink-0" />
                        <span>GAME OVER</span>
                      </div>
                      <p className="text-xs sm:text-sm" style={{ color: 'var(--mute)' }}>
                        Kucing tersandung {MAX_RUNNER_TRIPS} kali dan kehabisan nyawa! Mau coba lagi
                        atau langsung masuk ke portofolio?
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                      <button
                        type="button"
                        onClick={handleLaunchQuest}
                        className="px-font text-xs sm:text-sm font-bold px-4 py-2 rounded-xl text-white inline-flex items-center gap-1.5 transition-transform hover:-translate-y-0.5 active:scale-95"
                        style={{ background: 'var(--a)' }}
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Ulangi Permainan</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          playSfx('chime');
                          setScreen('world');
                        }}
                        className="ghost !py-2 !px-4 px-font text-xs sm:text-sm font-bold inline-flex items-center gap-1.5"
                        style={{ borderColor: 'var(--b)', color: 'var(--b)' }}
                      >
                        <span>Lanjut ke Portofolio</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              )}

              <div className="runner-ground" />
            </div>

            <div className="space-y-3">
              <div className="relative">
                <div
                  className={`grid grid-cols-1 sm:grid-cols-3 gap-3 items-stretch ${
                    runnerGameOver ? 'invisible pointer-events-none select-none' : ''
                  }`}
                  aria-hidden={runnerGameOver || undefined}
                >
                  <button
                    type="button"
                    onClick={triggerJump}
                    tabIndex={runnerGameOver ? -1 : undefined}
                    className="game-transition-btn sm:col-span-2 h-full !py-3.5 !px-5"
                  >
                    <div className="space-y-0.5">
                      <div className="px-font text-[11px] uppercase tracking-wider text-white/85">
                        {runnerCleared ? 'STAGE CLEARED!' : 'KONTROL PEMAIN // SPASI / KLIK'}
                      </div>
                      <div className="px-font text-xl sm:text-2xl font-bold inline-flex items-center gap-2">
                        {runnerCleared ? (
                          <>
                            <PartyPopper className="w-5 h-5 shrink-0" />
                            <span>Memasuki Portofolio...</span>
                          </>
                        ) : (
                          <>
                            <PawPrint className="w-5 h-5 shrink-0" />
                            <span>Lompat! (Spasi)</span>
                          </>
                        )}
                      </div>
                    </div>
                    <span className="game-transition-arrow !w-10 !h-10" aria-hidden="true">
                      <ChevronRight className="w-5 h-5" />
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      playSfx('chime');
                      setScreen('world');
                    }}
                    tabIndex={runnerGameOver ? -1 : undefined}
                    className="game-transition-btn secondary-step h-full !py-3.5 !px-5"
                  >
                    <div className="space-y-0.5">
                      <div
                        className="px-font text-[10px] uppercase tracking-wider"
                        style={{ color: 'var(--b)' }}
                      >
                        JALUR PINTAS
                      </div>
                      <div className="px-font text-base sm:text-lg font-bold">
                        Lanjut ke Portofolio
                      </div>
                    </div>
                    <span className="game-transition-arrow !w-9 !h-9" aria-hidden="true">
                      <ChevronRight className="w-4 h-4" />
                    </span>
                  </button>
                </div>

                {runnerGameOver && (
                  <div
                    className="screen-fade absolute inset-0 rounded-2xl border-2 px-5 py-3 flex items-center justify-center text-center text-xs sm:text-sm font-medium"
                    style={{
                      borderColor: 'color-mix(in srgb, var(--a) 55%, var(--line))',
                      background: 'color-mix(in srgb, var(--bg2) 86%, transparent)',
                      color: 'var(--ink)',
                    }}
                  >
                    <span className="inline-flex flex-wrap items-center justify-center gap-1.5">
                      <Skull className="w-4 h-4 shrink-0" style={{ color: 'var(--a)' }} />
                      <strong style={{ color: 'var(--a)' }}>GAME OVER</strong> — Nyawa habis (
                      {MAX_RUNNER_TRIPS}/{MAX_RUNNER_TRIPS} tersandung). Pilih{' '}
                      <strong style={{ color: 'var(--a)' }}>Ulangi Permainan</strong> atau{' '}
                      <strong style={{ color: 'var(--b)' }}>Lanjut ke Portofolio</strong> pada panel
                      di atas.
                    </span>
                  </div>
                )}
              </div>

              <p className="text-xs sm:text-sm text-center" style={{ color: 'var(--mute)' }}>
                {runnerCleared
                  ? '🎉 Berhasil mencapai rumah! Membuka dunia portofolio...'
                  : runnerHint}
              </p>
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------------
            SCREEN 4: UNIFIED SCROLL-TO-RUN WORLD + FLOATING WARP-PIPE DOCK
        ------------------------------------------------------------------ */}
        {!fastMode && screen === 'world' && (
          <div className="screen-fade pb-36 space-y-6">
            <div
              className="sticky top-[62px] z-30 rounded-2xl border-2 overflow-hidden shadow-lg backdrop-blur-md"
              style={{
                borderColor: 'var(--line)',
                background: 'color-mix(in srgb, var(--bg2) 92%, transparent)',
              }}
            >
              <div
                className="px-4 py-2 flex flex-wrap items-center justify-between gap-2 text-xs border-b"
                style={{ borderColor: 'color-mix(in srgb, var(--line) 70%, transparent)' }}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className="px-font px-2.5 py-0.5 rounded-full font-bold text-white"
                    style={{ background: 'var(--a)' }}
                  >
                    {activeMissionObj.title}
                  </span>
                </div>

                <div className="px-font flex items-center gap-3">
                  <span style={{ color: 'var(--b)' }}>XP: {totalXp}</span>
                  <span style={{ color: 'var(--mute)' }}>{Math.round(scrollProgress)}% JALAN</span>
                </div>
              </div>

              <div className="relative h-16 overflow-hidden select-none">
                <div
                  className="absolute top-1.5 opacity-70 pointer-events-none transition-all duration-300"
                  style={{ left: `${10 + scrollProgress * 0.12}%` }}
                >
                  <PixelCloudSVG variant="puff" theme={theme} className="w-12 h-auto" />
                </div>
                <div
                  className="absolute top-2 opacity-65 pointer-events-none transition-all duration-300"
                  style={{ left: `${56 - scrollProgress * 0.1}%` }}
                >
                  <PixelCloudSVG variant="fluffy" theme={theme} className="w-14 h-auto" />
                </div>

                {STAGES.map((st, idx) => {
                  const posPct = 10 + idx * 17.5;
                  const isActive = activeStageId === st.id;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => handleWarpTo(st.id)}
                      className="absolute bottom-[10px] -translate-x-1/2 flex flex-col items-center z-10 group"
                      style={{ left: `${posPct}%` }}
                    >
                      <span className="text-xs leading-none mb-0.5">{st.icon}</span>
                      <span
                        className="px-font text-[10px] px-1.5 rounded transition-colors"
                        style={{
                          background: isActive ? 'var(--a)' : 'rgba(15,14,36,0.65)',
                          color: isActive ? '#FFFFFF' : '#ECEAF8',
                        }}
                      >
                        {st.label}
                      </span>
                    </button>
                  );
                })}

                {[18.5, 36, 53.5, 71].map((logX) => (
                  <div
                    key={logX}
                    className="absolute bottom-[10px] -translate-x-1/2 opacity-85 pointer-events-none"
                    style={{ left: `${logX}%` }}
                  >
                    <PixelLogSVG className="w-5 h-4" />
                  </div>
                ))}

                <button
                  type="button"
                  onClick={() => handleWarpTo('finish')}
                  className="absolute bottom-[10px] -translate-x-1/2 flex flex-col items-center z-10"
                  style={{ left: '91%' }}
                >
                  <Flag className="w-3.5 h-3.5 mb-0.5" style={{ color: 'var(--a)' }} />
                  <span className="px-font text-[10px] px-1.5 rounded bg-black/60 text-white">
                    Finish
                  </span>
                </button>

                <div
                  className="absolute z-20 -translate-x-1/2 pointer-events-none transition-all duration-150"
                  style={{
                    left: `${10 + (scrollProgress / 100) * 70}%`,
                    bottom: isWarping ? '2px' : catHopping ? '24px' : '12px',
                    opacity: isWarping ? 0.35 : 1,
                  }}
                >
                  <PixelCatSVG className="w-9 h-9" />
                </div>

                <div className="runner-ground !h-[12px] !border-t-2" />
              </div>
            </div>

            <div className="space-y-6">
              {STAGES.map((stage) => {
                const cleared = visitedStages.includes(stage.id);
                return (
                  <section
                    key={stage.id}
                    id={`stage-${stage.id}`}
                    ref={(el) => {
                      stageRefs.current[stage.id] = el;
                    }}
                    className="panel-box p-5 sm:p-7 space-y-5 scroll-mt-44"
                  >
                    <div
                      className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b"
                      style={{ borderColor: 'color-mix(in srgb, var(--line) 75%, transparent)' }}
                    >
                      <div className="space-y-1">
                        <div
                          className="px-font text-[11px] uppercase tracking-wider"
                          style={{ color: 'var(--a)' }}
                        >
                          {stage.sub}
                        </div>
                        <h2 className="px-font text-2xl sm:text-3xl font-bold flex items-center gap-2.5">
                          <span>{stage.icon}</span>
                          <span>{stage.label}</span>
                        </h2>
                      </div>
                      <span
                        className="px-font text-[11px] px-2.5 py-1 rounded-full border inline-flex items-center gap-1"
                        style={{
                          borderColor: cleared ? 'var(--b)' : 'var(--line)',
                          color: cleared ? 'var(--b)' : 'var(--mute)',
                        }}
                      >
                        {cleared ? (
                          <>
                            <Check className="w-3.5 h-3.5 shrink-0" />
                            <span>CLEARED (+200 XP)</span>
                          </>
                        ) : (
                          <span>BELUM TERKUNJUNGI</span>
                        )}
                      </span>
                    </div>

                    {renderNodeContent(stage.id)}
                  </section>
                );
              })}

              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-8 items-stretch">
                <button
                  type="button"
                  onClick={() => {
                    playSfx('chime');
                    setScreen('mission');
                  }}
                  className="game-transition-btn secondary-step h-full !py-3.5 !px-5 !gap-3.5"
                  aria-label="Kembali ke halaman pilih peran untuk ganti peran"
                >
                  <span className="game-transition-arrow !w-9 !h-9 !rounded-xl" aria-hidden="true">
                    <ChevronLeft className="w-5 h-5" />
                  </span>
                  <div className="space-y-0.5 min-w-0 flex-1">
                    <div
                      className="px-font text-[10px] uppercase tracking-wider truncate"
                      style={{ color: 'var(--b)' }}
                    >
                      PILIH PERAN
                    </div>
                    <div className="px-font text-lg sm:text-xl font-bold tracking-wide leading-tight whitespace-nowrap">
                      Ganti Peran
                    </div>
                    <div className="text-[11px] truncate" style={{ color: 'var(--mute)' }}>
                      Ubah fokus peran &amp; proyek
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleWarpTo('finish')}
                  className="game-transition-btn h-full !py-3.5 !px-5 !gap-3.5"
                  aria-label="Selesaikan Quest dan buka halaman penutup Finish"
                >
                  <div className="space-y-0.5 min-w-0 flex-1">
                    <div className="px-font text-[10px] uppercase tracking-wider text-white/90 flex items-center gap-1">
                      <Flag className="w-3 h-3 shrink-0" />
                      <span className="truncate">STEP TERAKHIR</span>
                    </div>
                    <div className="px-font text-lg sm:text-xl font-bold tracking-wide leading-tight whitespace-nowrap">
                      Finish
                    </div>
                    <div className="text-[11px] text-white/90 truncate">
                      Lihat total XP, lencana &amp; kontak
                    </div>
                  </div>
                  <span className="game-transition-arrow !w-9 !h-9 !rounded-xl" aria-hidden="true">
                    <ChevronRight className="w-5 h-5" />
                  </span>
                </button>
              </div>
            </div>

            <nav
              aria-label="Navigasi Pipa Warp"
              className="fixed bottom-3 left-1/2 -translate-x-1/2 z-40 w-[94%] max-w-2xl rounded-2xl border-2 px-2.5 sm:px-4 py-2 shadow-2xl backdrop-blur-md"
              style={{
                borderColor: 'var(--line)',
                background: 'color-mix(in srgb, var(--bg) 90%, transparent)',
              }}
            >
              <div className="grid grid-cols-6 gap-1.5 sm:gap-2.5 items-end">
                {STAGES.map((st) => {
                  const isActive = activeStageId === st.id;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => handleWarpTo(st.id)}
                      className="warp-pipe"
                    >
                      <span className="text-sm sm:text-base mb-0.5 leading-none">{st.icon}</span>
                      <div
                        className="pipe-rim"
                        style={{
                          background: isActive
                            ? 'linear-gradient(90deg, #FF4D8D, #FF8AB5, #D6285A)'
                            : 'linear-gradient(90deg, #22C55E, #86EFAC, #15803D)',
                        }}
                      />
                      <div
                        className="pipe-body text-center"
                        style={{
                          background: isActive
                            ? 'linear-gradient(90deg, #E13572, #FF4D8D, #B91C4A)'
                            : 'linear-gradient(90deg, #16A34A, #4ADE80, #15803D)',
                        }}
                      >
                        <span className="px-font text-[10px] sm:text-xs font-bold text-white block truncate">
                          {st.label}
                        </span>
                      </div>
                    </button>
                  );
                })}

                <button
                  type="button"
                  onClick={() => handleWarpTo('finish')}
                  className="warp-pipe relative"
                >
                  {activeStageId === 'kontak' && (
                    <span
                      className="px-font absolute -top-6 whitespace-nowrap text-[9px] px-1.5 py-0.5 rounded text-white font-bold animate-bounce inline-flex items-center gap-0.5"
                      style={{ background: 'var(--a)' }}
                    >
                      <span>KLIK FINISH</span>
                      <ChevronDown className="w-3 h-3 shrink-0" />
                    </span>
                  )}
                  <Flag className="w-4 h-4 mb-0.5" style={{ color: '#FDE047' }} />
                  <div
                    className="pipe-rim"
                    style={{ background: 'linear-gradient(90deg, #F59E0B, #FDE047, #B45309)' }}
                  />
                  <div
                    className="pipe-body text-center"
                    style={{ background: 'linear-gradient(90deg, #D97706, #FBBF24, #92400E)' }}
                  >
                    <span className="px-font text-[10px] sm:text-xs font-bold text-white block truncate">
                      Finish
                    </span>
                  </div>
                </button>
              </div>
            </nav>
          </div>
        )}

        {/* ------------------------------------------------------------------
            SCREEN 5: FINISH QUEST & RECRUITER PASS (CLOSING SCREEN)
        ------------------------------------------------------------------ */}
        {!fastMode && screen === 'finish' && (
          <div className="screen-fade max-w-3xl mx-auto space-y-6">
            <section className="panel-box p-6 sm:p-8 relative overflow-hidden space-y-6">
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-28 overflow-hidden"
                aria-hidden="true"
              >
                {[10, 22, 34, 48, 62, 75, 88].map((leftPct, idx) => (
                  <span
                    key={leftPct}
                    className="absolute top-0 w-2.5 h-2.5 rounded-xs"
                    style={{
                      left: `${leftPct}%`,
                      background: idx % 2 === 0 ? 'var(--a)' : 'var(--b)',
                      animation: `confettiFall ${1.8 + (idx % 3) * 0.5}s linear infinite`,
                      animationDelay: `${idx * 0.2}s`,
                    }}
                  />
                ))}
              </div>

              <div className="text-center space-y-3 relative z-10">
                <div
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs px-font font-bold"
                  style={{ borderColor: 'var(--a)', color: 'var(--a)', background: 'var(--bg)' }}
                >
                  <Trophy className="w-4 h-4" />
                  <span>QUEST COMPLETE · RECRUITER PASS</span>
                </div>

                <div className="flex justify-center">
                  <PixelCatSVG className="w-16 h-16 cat-hop" />
                </div>

                <h1 className="px-font text-3xl sm:text-5xl font-bold">
                  Terima Kasih Telah Menjelajah!
                </h1>
                <p className="text-sm sm:text-base max-w-[52ch] mx-auto" style={{ color: 'var(--mute)' }}>
                  Anda telah menyelesaikan petualangan portofolio{' '}
                  <strong style={{ color: 'var(--ink)' }}>BuiltByL – {PROFILE.name}</strong>. Berikut
                  ringkasan eksplorasi &amp; akses kontak langsung.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3 text-center">
                <div
                  className="rounded-xl p-3 border"
                  style={{ borderColor: 'var(--line)', background: 'var(--bg)' }}
                >
                  <div className="px-font text-xl sm:text-2xl font-bold" style={{ color: 'var(--b)' }}>
                    {totalXp}
                  </div>
                  <div className="text-[11px]" style={{ color: 'var(--mute)' }}>
                    Total XP
                  </div>
                </div>
                <div
                  className="rounded-xl p-3 border"
                  style={{ borderColor: 'var(--line)', background: 'var(--bg)' }}
                >
                  <div className="px-font text-xl sm:text-2xl font-bold" style={{ color: 'var(--a)' }}>
                    {visitedStages.length}/{STAGES.length}
                  </div>
                  <div className="text-[11px]" style={{ color: 'var(--mute)' }}>
                    Pos Dijelajahi
                  </div>
                </div>
                <div
                  className="rounded-xl p-3 border"
                  style={{ borderColor: 'var(--line)', background: 'var(--bg)' }}
                >
                  <div className="px-font text-xl sm:text-2xl font-bold" style={{ color: '#FDE047' }}>
                    {unlockedBadges.length}/3
                  </div>
                  <div className="text-[11px]" style={{ color: 'var(--mute)' }}>
                    Lencana
                  </div>
                </div>
              </div>

              <div
                className="rounded-xl p-4 sm:p-5 border space-y-2"
                style={{
                  borderColor: 'var(--b)',
                  background: 'color-mix(in srgb, var(--b) 8%, var(--bg))',
                }}
              >
                <div className="px-font text-xs uppercase tracking-wider" style={{ color: 'var(--b)' }}>
                  RINGKASAN KANDIDAT · {activeMissionObj.title}
                </div>
                <p className="text-sm leading-relaxed">{activeMissionObj.finishPitch}</p>
              </div>

              <div className="space-y-2">
                <div className="px-font text-xs uppercase tracking-wider" style={{ color: 'var(--mute)' }}>
                  LENCANA PENCAPAIAN ({unlockedBadges.length}/3 TERBUKA)
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {Object.values(BADGE_DEFS).map((b) => {
                    const has = unlockedBadges.includes(b.id);
                    return (
                      <div
                        key={b.id}
                        className={`rounded-xl p-3 border text-left space-y-1 ${has ? '' : 'opacity-45'}`}
                        style={{
                          borderColor: has ? 'var(--a)' : 'var(--line)',
                          background: 'var(--bg)',
                        }}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-lg">{b.icon}</span>
                          <span
                            className="px-font text-[10px]"
                            style={{ color: has ? 'var(--b)' : 'var(--mute)' }}
                          >
                            {has ? `+${b.xp} XP` : 'TERKUNCI'}
                          </span>
                        </div>
                        <div className="px-font text-sm font-bold">{b.title}</div>
                        <div className="text-[11px]" style={{ color: 'var(--mute)' }}>
                          {b.desc}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="pt-2 border-t space-y-4" style={{ borderColor: 'var(--line)' }}>
                <KontakSection
                  copiedField={copiedField}
                  copyToClipboard={copyToClipboard}
                  mailtoUrl={mailtoUrl}
                  showDirectButtons
                />
              </div>
            </section>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  playSfx('warp');
                  setActiveStageId('tentang');
                  setScreen('world');
                }}
                className="game-transition-btn secondary-step !py-4 !px-5"
              >
                <div className="space-y-0.5">
                  <div
                    className="px-font text-[11px] uppercase tracking-wider"
                    style={{ color: 'var(--b)' }}
                  >
                    NAVIGASI GAME
                  </div>
                  <div className="px-font text-xl font-bold">Kembali ke Portofolio</div>
                </div>
                <span className="game-transition-arrow !w-10 !h-10" aria-hidden="true">
                  <ChevronLeft className="w-5 h-5" />
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  playSfx('start');
                  setVisitedStages(['tentang']);
                  setUnlockedBadges([]);
                  setSelectedProjectId(null);
                  setVictoryPlayed(false);
                  setScreen('intro');
                }}
                className="game-transition-btn !py-4 !px-5"
              >
                <div className="space-y-0.5">
                  <div className="px-font text-[11px] uppercase tracking-wider text-white/85">
                    MULAI SESI BARU
                  </div>
                  <div className="px-font text-xl font-bold inline-flex items-center gap-2">
                    <RotateCcw className="w-5 h-5 shrink-0" />
                    <span>Main Ulang dari Awal</span>
                  </div>
                </div>
                <span className="game-transition-arrow !w-10 !h-10" aria-hidden="true">
                  <ChevronRight className="w-5 h-5" />
                </span>
              </button>
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------------
            SCREEN 6: MODE CEPAT (SINGLE-SCROLL CLEAN PORTFOLIO)
        ------------------------------------------------------------------ */}
        {fastMode && (
          <div className="screen-fade space-y-6 pb-12">
            <div className="panel-box p-5 space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="px-font text-xs uppercase tracking-wider" style={{ color: 'var(--b)' }}>
                    MODE CEPAT AKTIF // RINGKASAN LANGSUNG
                  </div>
                  <h1 className="px-font text-2xl sm:text-3xl font-bold">
                    {PROFILE.name} — {PROFILE.role}
                  </h1>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    playSfx('start');
                    setFastMode(false);
                  }}
                  className="ghost text-xs sm:text-sm font-semibold inline-flex items-center gap-1"
                  style={{ borderColor: 'var(--a)', color: 'var(--a)' }}
                >
                  <span>Kembali ke Mode Game</span>
                  <ChevronRight className="w-4 h-4 shrink-0" />
                </button>
              </div>
              <div
                className="flex flex-wrap items-center gap-2 pt-1 border-t"
                style={{ borderColor: 'color-mix(in srgb, var(--line) 65%, transparent)' }}
              >
                {STAGES.map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => jumpToWorldStage(st.id)}
                    className="ghost !py-1 !px-3 text-xs inline-flex items-center gap-1.5"
                  >
                    <span>{st.icon}</span>
                    <span>{st.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {STAGES.map((stage) => (
              <section
                key={stage.id}
                id={`fast-stage-${stage.id}`}
                className="panel-box p-5 sm:p-7 space-y-5 scroll-mt-24"
              >
                <div
                  className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b"
                  style={{ borderColor: 'color-mix(in srgb, var(--line) 75%, transparent)' }}
                >
                  <div className="space-y-0.5">
                    <div
                      className="px-font text-[11px] uppercase tracking-wider"
                      style={{ color: 'var(--a)' }}
                    >
                      {stage.sub}
                    </div>
                    <h2 className="px-font text-2xl sm:text-3xl font-bold flex items-center gap-2">
                      <span>{stage.icon}</span>
                      <span>{stage.label}</span>
                    </h2>
                  </div>
                </div>
                {renderNodeContent(stage.id)}
              </section>
            ))}
          </div>
        )}
      </main>

      {/* ====================================================================
          GROUNDED MINIMAL FOOTER
      ==================================================================== */}
      {!(!fastMode && screen === 'world') && (
        <footer
          className="relative z-10 border-t backdrop-blur-md mt-auto"
          style={{
            borderColor: 'color-mix(in srgb, var(--line) 65%, transparent)',
            background: 'color-mix(in srgb, var(--bg) 68%, transparent)',
          }}
        >
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="px-font font-bold text-sm">
                Built<span style={{ color: 'var(--a)' }}>By</span>L
              </span>
              <span style={{ color: 'var(--mute)' }}>
                · {PROFILE.name} · {PROFILE.location}
              </span>
            </div>
            <div className="flex items-center gap-3" style={{ color: 'var(--mute)' }}>
              <span className="px-font text-[11px] inline-flex items-center gap-1.5" style={{ color: 'var(--b)' }}>
                {theme === 'dark' ? (
                  <>
                    <Moon className="w-3.5 h-3.5 shrink-0" />
                    <span>STARRY PIXEL SKY</span>
                  </>
                ) : (
                  <>
                    <Sun className="w-3.5 h-3.5 shrink-0" />
                    <span>DAYLIGHT PIXEL SKY</span>
                  </>
                )}
              </span>
              <span>·</span>
              <button
                type="button"
                onClick={() => {
                  playSfx('chime');
                  setSkyPaused((p) => !p);
                }}
                className="underline hover:text-[var(--ink)] transition-colors"
              >
                {skyPaused ? 'Jalankan awan' : 'Jeda awan'}
              </button>
            </div>
          </div>
        </footer>
      )}

      {/* ====================================================================
          MODALS & NOTIFICATIONS (PortfolioModals.jsx)
      ==================================================================== */}
      <ProjectModal
        key={activeProject?.id || 'closed'}
        activeProject={activeProject}
        onClose={() => setActiveProject(null)}
        projectPerspective={projectPerspective}
        viewedPerspectives={viewedPerspectives}
        switchPerspective={switchPerspective}
        playSfx={playSfx}
        theme={theme}
        setTheme={setTheme}
        skyPaused={skyPaused}
        setSkyPaused={setSkyPaused}
      />

      <CertificateModal activeCert={activeCert} onClose={() => setActiveCert(null)} />

      <NotificationLayer
        badgePopup={badgePopup}
        toast={toast}
        isWorldBottomDock={screen === 'world' && !fastMode}
      />
    </div>
  );
}
