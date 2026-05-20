'use client';

import { useEffect, useState } from 'react';

const STATUS_ITEMS = [
  { label: 'SYS', value: 'ONLINE', color: '#00ff88' },
  { label: 'AI', value: 'READY', color: '#00d4ff' },
  { label: 'NET', value: '98%', color: '#0066ff' },
];

const DATA_STREAM =
  'GEMINI_1.5_FLASH » ACTIVE   |   VECTOR_DB » INDEXED   |   TLS_1.3 » SECURED   |   LATENCY » 12ms   |   UPTIME » 99.97%   |   BUILD » v2.0.1   |   ';

export default function StatusBar() {
  const [time, setTime] = useState('');
  const [date, setDate] = useState('');

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('en-GB', { hour12: false }));
      setDate(
        now.toLocaleDateString('en-GB', {
          weekday: 'short',
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        })
      );
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <header
      style={{
        display: 'flex',
        flexDirection: 'column',
        background: 'rgba(6, 20, 40, 0.95)',
        borderBottom: '1px solid rgba(0, 212, 255, 0.2)',
        boxShadow: '0 2px 24px rgba(0, 212, 255, 0.08)',
        flexShrink: 0,
      }}
    >
      {/* Main HUD bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '10px 24px',
          fontFamily: 'var(--font-rajdhani), sans-serif',
        }}
      >
        {/* Left: Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {/* Animated indicator dot */}
            <span
              style={{
                display: 'inline-block',
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: '#00d4ff',
                boxShadow: '0 0 8px #00d4ff, 0 0 16px #00d4ff55',
                animation: 'blink 2s ease-in-out infinite',
              }}
            />
            <span
              style={{
                fontFamily: 'var(--font-exo2), sans-serif',
                fontSize: 18,
                fontWeight: 200,
                letterSpacing: '0.3em',
                color: '#00d4ff',
                textShadow: '0 0 12px #00d4ff88',
                textTransform: 'uppercase',
              }}
            >
              JARVIS
            </span>
          </div>
          <span
            style={{
              color: 'rgba(0, 212, 255, 0.35)',
              fontSize: 12,
              letterSpacing: '0.1em',
            }}
          >
            ◈
          </span>
          <span
            style={{
              color: '#2a5a78',
              fontSize: 11,
              letterSpacing: '0.2em',
              fontWeight: 600,
            }}
          >
            COMMAND CENTER v2.0
          </span>
        </div>

        {/* Center: Clock */}
        <div style={{ textAlign: 'center' }}>
          <div
            style={{
              fontFamily: 'var(--font-geist-mono, monospace)',
              fontSize: 22,
              color: '#00d4ff',
              textShadow: '0 0 16px #00d4ff88',
              letterSpacing: '0.12em',
              lineHeight: 1,
            }}
          >
            {time}
          </div>
          <div
            style={{
              fontSize: 10,
              color: '#2a5a78',
              letterSpacing: '0.18em',
              marginTop: 2,
              textTransform: 'uppercase',
            }}
          >
            {date}
          </div>
        </div>

        {/* Right: Status indicators */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          {STATUS_ITEMS.map((item) => (
            <div
              key={item.label}
              style={{ display: 'flex', alignItems: 'center', gap: 6 }}
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  background: item.color,
                  boxShadow: `0 0 6px ${item.color}`,
                  flexShrink: 0,
                }}
              />
              <span style={{ color: '#2a5a78', fontSize: 10, letterSpacing: '0.15em' }}>
                {item.label}
              </span>
              <span
                style={{
                  color: item.color,
                  fontSize: 11,
                  fontWeight: 600,
                  letterSpacing: '0.1em',
                }}
              >
                {item.value}
              </span>
            </div>
          ))}

          {/* Divider */}
          <div style={{ width: 1, height: 24, background: 'rgba(0,212,255,0.15)' }} />

          {/* User chip */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '4px 12px',
              background: 'rgba(0, 212, 255, 0.06)',
              border: '1px solid rgba(0, 212, 255, 0.2)',
              borderRadius: 2,
            }}
          >
            <div
              style={{
                width: 20,
                height: 20,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #0066ff, #7c3aed)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 10,
                color: '#fff',
                fontWeight: 700,
              }}
            >
              S
            </div>
            <div style={{ lineHeight: 1 }}>
              <div style={{ fontSize: 11, color: '#e0f7ff', letterSpacing: '0.1em' }}>
                SIR
              </div>
              <div style={{ fontSize: 9, color: '#2a5a78', letterSpacing: '0.15em' }}>
                AUTHORIZED
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Data stream ticker */}
      <div
        style={{
          overflow: 'hidden',
          height: 20,
          background: 'rgba(0, 212, 255, 0.04)',
          borderTop: '1px solid rgba(0, 212, 255, 0.08)',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            display: 'flex',
            whiteSpace: 'nowrap',
            animation: 'data-stream 22s linear infinite',
            color: '#1a4a68',
            fontSize: 9,
            letterSpacing: '0.2em',
          }}
        >
          {DATA_STREAM.repeat(4)}
        </div>
      </div>
    </header>
  );
}
