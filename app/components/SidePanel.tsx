'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  BookOpen,
  Terminal,
  Settings,
  Cpu,
  HardDrive,
  Wifi,
  Zap,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

interface QuickAction {
  icon: React.ReactNode;
  label: string;
  description: string;
  color: string;
  status?: string;
}

const QUICK_ACTIONS: QuickAction[] = [
  {
    icon: <Calendar size={18} />,
    label: 'CALENDAR',
    description: 'Schedule & Events',
    color: '#00d4ff',
    status: 'LINKED',
  },
  {
    icon: <BookOpen size={18} />,
    label: 'NOTION',
    description: 'Notes & Docs',
    color: '#7c3aed',
    status: 'PENDING',
  },
  {
    icon: <Terminal size={18} />,
    label: 'TERMINAL',
    description: 'System Commands',
    color: '#00ff88',
    status: 'READY',
  },
  {
    icon: <Settings size={18} />,
    label: 'SETTINGS',
    description: 'Configuration',
    color: '#ffa500',
  },
];

interface SystemMeter {
  icon: React.ReactNode;
  label: string;
  value: number;
  color: string;
}

const SYSTEM_METERS: SystemMeter[] = [
  { icon: <Cpu size={12} />, label: 'CPU', value: 34, color: '#00d4ff' },
  { icon: <HardDrive size={12} />, label: 'MEM', value: 61, color: '#0066ff' },
  { icon: <Wifi size={12} />, label: 'NET', value: 98, color: '#00ff88' },
  { icon: <Zap size={12} />, label: 'GPU', value: 17, color: '#7c3aed' },
];

export default function SidePanel() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <AnimatePresence initial={false}>
      <motion.aside
        animate={{ width: collapsed ? 48 : 260 }}
        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
        style={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          borderLeft: '1px solid rgba(0, 212, 255, 0.12)',
          background: 'rgba(6, 20, 40, 0.6)',
          backdropFilter: 'blur(12px)',
          overflow: 'hidden',
          flexShrink: 0,
        }}
      >
        {/* Toggle button */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          style={{
            width: '100%',
            padding: '12px 0',
            background: 'rgba(0, 212, 255, 0.04)',
            border: 'none',
            borderBottom: '1px solid rgba(0, 212, 255, 0.08)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#2a5a78',
            transition: 'color 0.2s',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = '#00d4ff')}
          onMouseLeave={(e) => (e.currentTarget.style.color = '#2a5a78')}
        >
          {collapsed ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
        </button>

        {!collapsed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 0.1 }}
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              gap: 0,
              overflowY: 'auto',
              padding: '12px',
            }}
          >
            {/* Section: Quick Actions */}
            <div style={{ marginBottom: 20 }}>
              <h3
                style={{
                  fontFamily: 'var(--font-rajdhani, sans-serif)',
                  fontSize: 10,
                  fontWeight: 700,
                  letterSpacing: '0.3em',
                  color: '#2a5a78',
                  marginBottom: 10,
                  paddingBottom: 6,
                  borderBottom: '1px solid rgba(0, 212, 255, 0.06)',
                }}
              >
                ◈ MODULES
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {QUICK_ACTIONS.map((action) => (
                  <motion.button
                    key={action.label}
                    whileHover={{
                      backgroundColor: 'rgba(0, 212, 255, 0.06)',
                      borderColor: `${action.color}44`,
                      x: 2,
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      padding: '8px 10px',
                      border: '1px solid rgba(0, 212, 255, 0.08)',
                      borderRadius: 3,
                      background: 'transparent',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                      width: '100%',
                      textAlign: 'left',
                    }}
                  >
                    <div
                      style={{
                        color: action.color,
                        display: 'flex',
                        alignItems: 'center',
                        flexShrink: 0,
                        opacity: 0.8,
                      }}
                    >
                      {action.icon}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        style={{
                          fontSize: 11,
                          color: '#a8d8ea',
                          letterSpacing: '0.12em',
                          fontFamily: 'var(--font-rajdhani, sans-serif)',
                          fontWeight: 600,
                        }}
                      >
                        {action.label}
                      </div>
                      <div
                        style={{
                          fontSize: 9,
                          color: '#1a4a68',
                          letterSpacing: '0.08em',
                        }}
                      >
                        {action.description}
                      </div>
                    </div>
                    {action.status && (
                      <span
                        style={{
                          fontSize: 8,
                          padding: '2px 6px',
                          borderRadius: 2,
                          background: `${action.color}15`,
                          border: `1px solid ${action.color}33`,
                          color: action.color,
                          letterSpacing: '0.1em',
                          flexShrink: 0,
                          fontFamily: 'var(--font-rajdhani, sans-serif)',
                          fontWeight: 700,
                        }}
                      >
                        {action.status}
                      </span>
                    )}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Section: System Meters */}
            <div style={{ marginBottom: 20 }}>
              <h3
                style={{
                  fontFamily: 'var(--font-rajdhani, sans-serif)',
                  fontSize: 10,
                  fontWeight: 700,
                  letterSpacing: '0.3em',
                  color: '#2a5a78',
                  marginBottom: 10,
                  paddingBottom: 6,
                  borderBottom: '1px solid rgba(0, 212, 255, 0.06)',
                }}
              >
                ◈ SYSTEM
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {SYSTEM_METERS.map((meter) => (
                  <div key={meter.label}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: 4,
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 6,
                          color: '#2a5a78',
                        }}
                      >
                        {meter.icon}
                        <span
                          style={{
                            fontSize: 10,
                            letterSpacing: '0.15em',
                            fontFamily: 'var(--font-rajdhani, sans-serif)',
                            fontWeight: 600,
                          }}
                        >
                          {meter.label}
                        </span>
                      </div>
                      <span
                        style={{
                          fontSize: 11,
                          color: meter.color,
                          fontWeight: 700,
                          fontFamily: 'var(--font-rajdhani, sans-serif)',
                        }}
                      >
                        {meter.value}%
                      </span>
                    </div>
                    {/* Bar background */}
                    <div
                      style={{
                        height: 3,
                        borderRadius: 2,
                        background: 'rgba(0, 212, 255, 0.08)',
                        overflow: 'hidden',
                      }}
                    >
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${meter.value}%` }}
                        transition={{ duration: 1.4, ease: 'easeOut', delay: 0.3 }}
                        style={{
                          height: '100%',
                          borderRadius: 2,
                          background: `linear-gradient(to right, ${meter.color}88, ${meter.color})`,
                          boxShadow: `0 0 8px ${meter.color}55`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Section: Recent Activity */}
            <div>
              <h3
                style={{
                  fontFamily: 'var(--font-rajdhani, sans-serif)',
                  fontSize: 10,
                  fontWeight: 700,
                  letterSpacing: '0.3em',
                  color: '#2a5a78',
                  marginBottom: 10,
                  paddingBottom: 6,
                  borderBottom: '1px solid rgba(0, 212, 255, 0.06)',
                }}
              >
                ◈ ACTIVITY LOG
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {[
                  { time: '22:45', text: 'Calendar sync completed', color: '#00ff88' },
                  { time: '22:30', text: 'Voice module loaded', color: '#00d4ff' },
                  { time: '22:15', text: 'System initialized', color: '#0066ff' },
                ].map((log, i) => (
                  <div
                    key={i}
                    style={{
                      display: 'flex',
                      gap: 8,
                      alignItems: 'flex-start',
                    }}
                  >
                    <span
                      style={{
                        fontSize: 9,
                        color: '#1a3a58',
                        fontFamily: 'var(--font-geist-mono, monospace)',
                        flexShrink: 0,
                        marginTop: 1,
                      }}
                    >
                      {log.time}
                    </span>
                    <div
                      style={{
                        width: 4,
                        height: 4,
                        borderRadius: '50%',
                        background: log.color,
                        boxShadow: `0 0 4px ${log.color}`,
                        flexShrink: 0,
                        marginTop: 4,
                      }}
                    />
                    <span
                      style={{
                        fontSize: 10,
                        color: '#5a9ab8',
                        lineHeight: 1.3,
                      }}
                    >
                      {log.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Collapsed icons */}
        {collapsed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 8,
              padding: '12px 0',
            }}
          >
            {QUICK_ACTIONS.map((action) => (
              <div
                key={action.label}
                title={action.label}
                style={{
                  color: action.color,
                  opacity: 0.5,
                  cursor: 'pointer',
                  padding: 4,
                  transition: 'opacity 0.2s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = '1')}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = '0.5')}
              >
                {action.icon}
              </div>
            ))}
          </motion.div>
        )}
      </motion.aside>
    </AnimatePresence>
  );
}
