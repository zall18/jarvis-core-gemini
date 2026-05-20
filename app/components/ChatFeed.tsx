'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export type MessageRole = 'jarvis' | 'user' | 'system';

export interface Message {
  id: string;
  role: MessageRole;
  text: string;
  timestamp: Date;
}

interface ChatFeedProps {
  messages: Message[];
}

const ROLE_CONFIG: Record<MessageRole, { label: string; color: string; prefix: string }> = {
  jarvis: { label: 'JARVIS', color: '#00d4ff', prefix: '[JARVIS]' },
  user:   { label: 'YOU',    color: '#e0f7ff', prefix: '[YOU]' },
  system: { label: 'SYS',   color: '#ffa500', prefix: '[SYSTEM]' },
};

function TypingMessage({ text, color }: { text: string; color: string }) {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDisplayed('');
    setDone(false);
    let i = 0;
    const speed = Math.max(12, 30 - text.length * 0.08);
    const interval = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(interval);
        setDone(true);
      }
    }, speed);
    return () => clearInterval(interval);
  }, [text]);

  return (
    <span style={{ color, lineHeight: 1.65 }}>
      {displayed}
      {!done && (
        <span
          style={{
            display: 'inline-block',
            width: 8,
            height: 14,
            background: color,
            marginLeft: 2,
            verticalAlign: 'middle',
            animation: 'blink 0.7s step-end infinite',
            opacity: 0.9,
          }}
        />
      )}
    </span>
  );
}

export default function ChatFeed({ messages }: ChatFeedProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div
      style={{
        flex: 1,
        overflowY: 'auto',
        padding: '16px 20px',
        display: 'flex',
        flexDirection: 'column',
        gap: 4,
      }}
    >
      {/* Session header */}
      <div
        style={{
          textAlign: 'center',
          marginBottom: 12,
          padding: '8px 0',
          borderBottom: '1px solid rgba(0,212,255,0.08)',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-rajdhani, sans-serif)',
            fontSize: 10,
            letterSpacing: '0.3em',
            color: '#1a4a68',
            textTransform: 'uppercase',
          }}
        >
          ◈ SESSION INITIALIZED ◈
        </span>
      </div>

      <AnimatePresence initial={false}>
        {messages.map((msg, idx) => {
          const cfg = ROLE_CONFIG[msg.role];
          const isLast = idx === messages.length - 1;
          const isJarvis = msg.role === 'jarvis';

          return (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, x: isJarvis ? -12 : 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              style={{ display: 'flex', flexDirection: 'column', gap: 2, marginBottom: 10 }}
            >
              {/* Role header line */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span
                  style={{
                    fontFamily: 'var(--font-rajdhani, sans-serif)',
                    fontSize: 10,
                    fontWeight: 700,
                    color: cfg.color,
                    letterSpacing: '0.2em',
                    textShadow: `0 0 8px ${cfg.color}88`,
                  }}
                >
                  {cfg.prefix}
                </span>
                <div style={{ flex: 1, height: 1, background: `linear-gradient(to right, ${cfg.color}22, transparent)` }} />
                <span style={{ fontSize: 9, color: '#1a3a58', letterSpacing: '0.1em' }}>
                  {msg.timestamp.toLocaleTimeString('en-GB', { hour12: false })}
                </span>
              </div>

              {/* Message body */}
              <div
                style={{
                  paddingLeft: 12,
                  borderLeft: `2px solid ${cfg.color}33`,
                  fontSize: 13,
                  lineHeight: 1.65,
                  fontFamily: 'var(--font-geist-mono, monospace)',
                }}
              >
                {isJarvis && isLast ? (
                  <TypingMessage text={msg.text} color={cfg.color} />
                ) : (
                  <span style={{ color: cfg.color }}>{msg.text}</span>
                )}
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>

      <div ref={bottomRef} />
    </div>
  );
}
