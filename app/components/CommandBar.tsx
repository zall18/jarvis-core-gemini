'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, MicOff, Send, ChevronRight } from 'lucide-react';

type BarState = 'idle' | 'recording' | 'processing';

interface CommandBarProps {
  onSend: (text: string) => void;
  onMicToggle?: () => void;
  barState?: BarState;
}

export default function CommandBar({ onSend, onMicToggle, barState = 'idle' }: CommandBarProps) {
  const [value, setValue] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const isRecording  = barState === 'recording';
  const isProcessing = barState === 'processing';

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      // Focus input on any printable key press when not already focused
      if (
        document.activeElement !== inputRef.current &&
        e.key.length === 1 &&
        !e.ctrlKey && !e.metaKey && !e.altKey
      ) {
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const handleSubmit = () => {
    const trimmed = value.trim();
    if (!trimmed) return;
    onSend(trimmed);
    setValue('');
  };

  return (
    <div
      style={{
        flexShrink: 0,
        padding: '12px 24px 16px',
        background: 'rgba(6, 20, 40, 0.95)',
        borderTop: '1px solid rgba(0, 212, 255, 0.15)',
        boxShadow: '0 -4px 32px rgba(0, 0, 0, 0.5)',
      }}
    >
      {/* Recording wave indicator */}
      <AnimatePresence>
        {isRecording && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 28 }}
            exit={{ opacity: 0, height: 0 }}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 3,
              marginBottom: 8,
            }}
          >
            {Array.from({ length: 32 }).map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  height: [4, 6 + Math.random() * 16, 4],
                }}
                transition={{
                  duration: 0.35 + Math.random() * 0.3,
                  repeat: Infinity,
                  repeatType: 'mirror',
                  delay: i * 0.03,
                }}
                style={{
                  width: 2.5,
                  borderRadius: 2,
                  background: 'linear-gradient(to top, #00ff88, #00d4ff)',
                  opacity: 0.85,
                  boxShadow: '0 0 4px #00ff8855',
                }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        {/* Terminal prefix */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0 }}>
          <ChevronRight size={14} color="#0066ff" strokeWidth={3} />
          <span
            style={{
              fontFamily: 'var(--font-rajdhani, sans-serif)',
              fontSize: 10,
              color: '#2a5a78',
              letterSpacing: '0.2em',
              fontWeight: 600,
            }}
          >
            CMD
          </span>
        </div>

        {/* Input field */}
        <div
          style={{
            flex: 1,
            position: 'relative',
            borderRadius: 4,
            overflow: 'hidden',
          }}
        >
          <input
            ref={inputRef}
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
            placeholder={
              isRecording
                ? 'Listening...'
                : isProcessing
                ? 'Processing your command...'
                : 'Speak or type a command, Sir...'
            }
            disabled={isProcessing}
            style={{
              width: '100%',
              padding: '10px 16px',
              fontSize: 13,
              fontFamily: 'var(--font-geist-mono, monospace)',
              color: '#e0f7ff',
              background: 'rgba(0, 212, 255, 0.04)',
              border: `1px solid ${
                isRecording
                  ? 'rgba(0, 255, 136, 0.5)'
                  : 'rgba(0, 212, 255, 0.15)'
              }`,
              borderRadius: 4,
              outline: 'none',
              transition: 'border-color 0.3s, box-shadow 0.3s',
              boxShadow: isRecording
                ? '0 0 16px rgba(0, 255, 136, 0.15), inset 0 0 16px rgba(0, 255, 136, 0.05)'
                : '0 0 8px rgba(0, 212, 255, 0.05)',
              letterSpacing: '0.02em',
            }}
            onFocus={(e) => {
              e.currentTarget.style.borderColor = 'rgba(0, 212, 255, 0.5)';
              e.currentTarget.style.boxShadow =
                '0 0 20px rgba(0, 212, 255, 0.15), inset 0 0 20px rgba(0, 212, 255, 0.05)';
            }}
            onBlur={(e) => {
              if (!isRecording) {
                e.currentTarget.style.borderColor = 'rgba(0, 212, 255, 0.15)';
                e.currentTarget.style.boxShadow = '0 0 8px rgba(0, 212, 255, 0.05)';
              }
            }}
          />
        </div>

        {/* Mic button */}
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          onClick={onMicToggle}
          disabled={isProcessing}
          style={{
            width: 40,
            height: 40,
            borderRadius: '50%',
            border: `1px solid ${isRecording ? '#00ff88' : 'rgba(0, 212, 255, 0.3)'}`,
            background: isRecording
              ? 'rgba(0, 255, 136, 0.12)'
              : 'rgba(0, 212, 255, 0.06)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: isProcessing ? 'not-allowed' : 'pointer',
            position: 'relative',
            flexShrink: 0,
            opacity: isProcessing ? 0.4 : 1,
            transition: 'all 0.3s',
          }}
        >
          {/* Pulsing rings when recording */}
          {isRecording && (
            <>
              <motion.div
                animate={{ scale: [1, 1.6], opacity: [0.5, 0] }}
                transition={{ duration: 1.2, repeat: Infinity }}
                style={{
                  position: 'absolute',
                  inset: -4,
                  borderRadius: '50%',
                  border: '1px solid #00ff88',
                }}
              />
              <motion.div
                animate={{ scale: [1, 2], opacity: [0.3, 0] }}
                transition={{ duration: 1.2, repeat: Infinity, delay: 0.3 }}
                style={{
                  position: 'absolute',
                  inset: -4,
                  borderRadius: '50%',
                  border: '1px solid #00ff88',
                }}
              />
            </>
          )}
          {isRecording ? (
            <MicOff size={16} color="#00ff88" />
          ) : (
            <Mic size={16} color="#00d4ff" />
          )}
        </motion.button>

        {/* Send button */}
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          onClick={handleSubmit}
          disabled={!value.trim() || isProcessing}
          style={{
            width: 40,
            height: 40,
            borderRadius: 4,
            border: '1px solid rgba(0, 212, 255, 0.3)',
            background: value.trim()
              ? 'linear-gradient(135deg, rgba(0, 102, 255, 0.3), rgba(0, 212, 255, 0.15))'
              : 'rgba(0, 212, 255, 0.04)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: value.trim() && !isProcessing ? 'pointer' : 'not-allowed',
            flexShrink: 0,
            opacity: value.trim() ? 1 : 0.3,
            transition: 'all 0.3s',
          }}
        >
          <Send size={16} color="#00d4ff" />
        </motion.button>
      </div>

      {/* Keyboard hint */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          marginTop: 8,
          gap: 16,
        }}
      >
        <span style={{ fontSize: 9, color: '#1a3a58', letterSpacing: '0.15em' }}>
          ENTER ⏎ SEND
        </span>
        <span style={{ fontSize: 9, color: '#1a3a58', letterSpacing: '0.15em' }}>
          ALT+M ◈ MIC
        </span>
      </div>
    </div>
  );
}
