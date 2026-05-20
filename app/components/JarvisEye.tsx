'use client';

import { motion } from 'framer-motion';

type EyeState = 'idle' | 'listening' | 'thinking' | 'speaking';

interface JarvisEyeProps {
  state?: EyeState;
}

const STATE_COLORS: Record<EyeState, { core: string; ring: string; glow: string }> = {
  idle:      { core: '#00d4ff', ring: '#0066ff', glow: '#00d4ff44' },
  listening: { core: '#00ff88', ring: '#00d4ff', glow: '#00ff8844' },
  thinking:  { core: '#7c3aed', ring: '#0066ff', glow: '#7c3aed44' },
  speaking:  { core: '#ffa500', ring: '#ff3b3b', glow: '#ffa50044' },
};

const STATE_LABELS: Record<EyeState, string> = {
  idle:      'STANDBY',
  listening: 'LISTENING',
  thinking:  'PROCESSING',
  speaking:  'RESPONDING',
};

export default function JarvisEye({ state = 'idle' }: JarvisEyeProps) {
  const colors = STATE_COLORS[state];
  const label  = STATE_LABELS[state];

  const coreAnim =
    state === 'listening'
      ? { scale: [1, 1.12, 0.96, 1.08, 1], transition: { duration: 0.6, repeat: Infinity } }
      : state === 'thinking'
      ? { scale: [1, 1.04, 1], transition: { duration: 1, repeat: Infinity } }
      : { scale: [1, 1.05, 1], transition: { duration: 3, repeat: Infinity, ease: 'easeInOut' } };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24 }}>
      {/* HUD Corner frame */}
      <div style={{ position: 'relative', width: 340, height: 340, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>

        {/* Corner brackets */}
        {[
          { top: 0, left: 0, borderWidth: '3px 0 0 3px' },
          { top: 0, right: 0, borderWidth: '3px 3px 0 0' },
          { bottom: 0, left: 0, borderWidth: '0 0 3px 3px' },
          { bottom: 0, right: 0, borderWidth: '0 3px 3px 0' },
        ].map((style, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              width: 28,
              height: 28,
              borderStyle: 'solid',
              borderColor: colors.ring,
              ...style,
              opacity: 0.8,
              boxShadow: `0 0 8px ${colors.ring}55`,
            }}
          />
        ))}

        {/* HUD dimension labels */}
        <div style={{ position: 'absolute', top: 8, left: '50%', transform: 'translateX(-50%)', fontFamily: 'var(--font-rajdhani, sans-serif)', fontSize: 10, color: '#2a5a78', letterSpacing: '0.3em' }}>
          ◈ CORE MODULE ◈
        </div>
        <div style={{ position: 'absolute', bottom: 6, left: '50%', transform: 'translateX(-50%)', fontFamily: 'var(--font-rajdhani, sans-serif)', fontSize: 10, color: '#2a5a78', letterSpacing: '0.3em' }}>
          ARC · REACTOR · IV
        </div>
        <div style={{ position: 'absolute', left: 6, top: '50%', transform: 'translateY(-50%) rotate(-90deg)', fontFamily: 'var(--font-rajdhani, sans-serif)', fontSize: 9, color: '#2a5a78', letterSpacing: '0.2em', whiteSpace: 'nowrap' }}>
          NEURAL-LINK
        </div>
        <div style={{ position: 'absolute', right: 6, top: '50%', transform: 'translateY(-50%) rotate(90deg)', fontFamily: 'var(--font-rajdhani, sans-serif)', fontSize: 9, color: '#2a5a78', letterSpacing: '0.2em', whiteSpace: 'nowrap' }}>
          GEM-1.5
        </div>

        {/* Outermost slow ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
          style={{
            position: 'absolute',
            width: 290,
            height: 290,
            borderRadius: '50%',
            border: `1px dashed ${colors.ring}33`,
          }}
        />

        {/* Outer rotating arc ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
          style={{
            position: 'absolute',
            width: 260,
            height: 260,
            borderRadius: '50%',
            border: `2px solid transparent`,
            borderTopColor: colors.ring,
            borderRightColor: `${colors.ring}44`,
            boxShadow: `0 0 16px ${colors.ring}33`,
          }}
        />

        {/* Counter-rotating ring */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
          style={{
            position: 'absolute',
            width: 220,
            height: 220,
            borderRadius: '50%',
            border: `1px solid transparent`,
            borderTopColor: colors.core,
            borderLeftColor: `${colors.core}55`,
          }}
        />

        {/* Segment ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
          style={{
            position: 'absolute',
            width: 185,
            height: 185,
            borderRadius: '50%',
            border: `2px solid transparent`,
            borderTopColor: `${colors.core}88`,
            borderBottomColor: `${colors.core}88`,
            boxShadow: `0 0 12px ${colors.glow}`,
          }}
        />

        {/* Glow halo */}
        <div
          style={{
            position: 'absolute',
            width: 155,
            height: 155,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${colors.glow} 0%, transparent 70%)`,
          }}
        />

        {/* Mid ring */}
        <div
          style={{
            position: 'absolute',
            width: 150,
            height: 150,
            borderRadius: '50%',
            border: `1px solid ${colors.core}33`,
            boxShadow: `0 0 20px ${colors.glow}, inset 0 0 20px ${colors.glow}`,
          }}
        />

        {/* Core orb */}
        <motion.div
          animate={coreAnim}
          style={{
            width: 110,
            height: 110,
            borderRadius: '50%',
            background: `radial-gradient(circle at 38% 38%, ${colors.core}ff, ${colors.ring}cc 55%, #020408 100%)`,
            boxShadow: `0 0 30px ${colors.core}88, 0 0 60px ${colors.glow}, 0 0 90px ${colors.glow}55`,
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Inner iris rings */}
          <div style={{
            width: 72,
            height: 72,
            borderRadius: '50%',
            border: `1px solid ${colors.core}55`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <div style={{
              width: 44,
              height: 44,
              borderRadius: '50%',
              border: `1px solid ${colors.core}88`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: `radial-gradient(circle, ${colors.core}44, transparent)`,
            }}>
              {/* Pupil */}
              <motion.div
                animate={{ scale: state === 'thinking' ? [1, 0.6, 1] : 1 }}
                transition={{ duration: 1.2, repeat: Infinity }}
                style={{
                  width: 14,
                  height: 14,
                  borderRadius: '50%',
                  background: '#fff',
                  boxShadow: `0 0 8px #fff, 0 0 16px ${colors.core}`,
                }}
              />
            </div>
          </div>

          {/* Specular highlight */}
          <div style={{
            position: 'absolute',
            top: 16,
            left: 22,
            width: 22,
            height: 12,
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.25)',
            transform: 'rotate(-30deg)',
            filter: 'blur(2px)',
          }} />
        </motion.div>
      </div>

      {/* State label */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ height: 1, width: 48, background: `linear-gradient(to right, transparent, ${colors.core}88)` }} />
        <span
          style={{
            fontFamily: 'var(--font-rajdhani, sans-serif)',
            fontSize: 13,
            letterSpacing: '0.35em',
            color: colors.core,
            textShadow: `0 0 10px ${colors.glow}`,
            fontWeight: 600,
          }}
        >
          {label}
        </span>
        <div style={{ height: 1, width: 48, background: `linear-gradient(to left, transparent, ${colors.core}88)` }} />
      </div>

      {/* Frequency bars */}
      <div style={{ display: 'flex', gap: 3, alignItems: 'flex-end', height: 28 }}>
        {Array.from({ length: 24 }).map((_, i) => {
          const isActive = state !== 'idle';
          const baseH = 4 + Math.sin(i * 1.1) * 6;
          return (
            <motion.div
              key={i}
              animate={isActive ? {
                height: [baseH, baseH + 8 + Math.random() * 10, baseH],
              } : { height: baseH }}
              transition={{
                duration: 0.4 + i * 0.02,
                repeat: isActive ? Infinity : 0,
                repeatType: 'mirror',
                delay: i * 0.04,
              }}
              style={{
                width: 3,
                height: baseH,
                borderRadius: 2,
                background: `linear-gradient(to top, ${colors.ring}, ${colors.core})`,
                opacity: isActive ? 0.9 : 0.3,
                boxShadow: isActive ? `0 0 4px ${colors.core}88` : 'none',
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
