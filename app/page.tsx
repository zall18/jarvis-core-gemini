'use client';

import { useState, useCallback, useEffect } from 'react';
import StatusBar from './components/StatusBar';
import JarvisEye from './components/JarvisEye';
import ChatFeed, { type Message } from './components/ChatFeed';
import CommandBar from './components/CommandBar';
import SidePanel from './components/SidePanel';
import ScanlineOverlay from './components/ScanlineOverlay';

type JarvisState = 'idle' | 'listening' | 'thinking' | 'speaking';
type BarState = 'idle' | 'recording' | 'processing';

function createInitialMessages(): Message[] {
  return [
    {
      id: '1',
      role: 'system',
      text: 'Neural link established. All systems operational.',
      timestamp: new Date(Date.now() - 120000),
    },
    {
      id: '2',
      role: 'jarvis',
      text: 'Good evening, Sir. All systems are online and functioning within normal parameters. How may I be of service?',
      timestamp: new Date(Date.now() - 60000),
    },
  ];
}

const JARVIS_RESPONSES = [
  "Certainly, Sir. I've processed your request and the results are most satisfactory. Shall I proceed with the next step?",
  "Right away, Sir. I've analysed the data and prepared a comprehensive summary for your review.",
  "A most excellent query, Sir. Allow me to compile the relevant information from my neural networks.",
  "Consider it done, Sir. I've scheduled the task and set the appropriate reminders in your calendar.",
  "Indeed, Sir. My analysis indicates a 94.7% probability of success with that approach. I'd recommend proceeding.",
  "Understood, Sir. I'm running diagnostics on the system now. Everything appears to be operating at peak efficiency.",
  "Very well, Sir. I've cross-referenced the data with our existing records. The correlation is quite fascinating.",
  "At once, Sir. I've initiated the protocol and all subsystems are responding as expected.",
];

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMessages(createInitialMessages());
    setMounted(true);
  }, []);
  const [jarvisState, setJarvisState] = useState<JarvisState>('idle');
  const [barState, setBarState] = useState<BarState>('idle');
  const [showChat, setShowChat] = useState(false);

  const addJarvisReply = useCallback(() => {
    const response = JARVIS_RESPONSES[Math.floor(Math.random() * JARVIS_RESPONSES.length)];

    setJarvisState('speaking');
    setBarState('idle');

    setMessages((prev) => [
      ...prev,
      {
        id: Date.now().toString() + '-j',
        role: 'jarvis',
        text: response,
        timestamp: new Date(),
      },
    ]);

    // Return to idle after "speaking"
    setTimeout(() => setJarvisState('idle'), 4000);
  }, []);

  const handleSend = useCallback(
    (text: string) => {
      // Show chat area if first user message
      if (!showChat) setShowChat(true);

      // Add user message
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          role: 'user',
          text,
          timestamp: new Date(),
        },
      ]);

      // Simulate thinking
      setJarvisState('thinking');
      setBarState('processing');

      setTimeout(() => {
        addJarvisReply();
      }, 1500 + Math.random() * 1500);
    },
    [showChat, addJarvisReply]
  );

  const handleMicToggle = useCallback(() => {
    if (barState === 'recording') {
      setBarState('idle');
      setJarvisState('idle');
    } else {
      setBarState('recording');
      setJarvisState('listening');
      if (!showChat) setShowChat(true);

      // Simulate stopping after 3s
      setTimeout(() => {
        setBarState('processing');
        setJarvisState('thinking');

        // Add a simulated voice command
        setMessages((prev) => [
          ...prev,
          {
            id: Date.now().toString(),
            role: 'user',
            text: 'Schedule my coding evaluation for 8 PM tonight.',
            timestamp: new Date(),
          },
        ]);

        setTimeout(() => addJarvisReply(), 1800);
      }, 3000);
    }
  }, [barState, showChat, addJarvisReply]);

  return (
    <div
      style={{
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        background: 'var(--bg-primary)',
        overflow: 'hidden',
      }}
    >
      {/* Scanline Overlay */}
      <ScanlineOverlay />

      {/* Top StatusBar */}
      <StatusBar />

      {/* Main Content Area */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        {/* Left: Main content */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
          }}
        >
          {/* Central area: Eye + Chat */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: showChat ? 'hidden' : 'auto' }}>
            {/* Jarvis Eye Area */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: showChat ? '12px 0 8px' : '32px 0 0',
                flex: showChat ? '0 0 auto' : '0 0 auto',
                maxHeight: showChat ? 180 : 'none',
                overflow: 'hidden',
                transition: 'all 0.5s ease',
                position: 'relative',
              }}
            >
              {/* Background radial glow */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: `radial-gradient(ellipse at center, rgba(0, 102, 255, 0.06) 0%, transparent 60%)`,
                  pointerEvents: 'none',
                }}
              />

              {/* Grid background pattern — covers full central area */}
              <div
                style={{
                  position: 'fixed',
                  top: 0,
                  left: 0,
                  right: 260,
                  bottom: 0,
                  backgroundImage: `
                    linear-gradient(rgba(0, 212, 255, 0.03) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(0, 212, 255, 0.03) 1px, transparent 1px)
                  `,
                  backgroundSize: '48px 48px',
                  pointerEvents: 'none',
                  zIndex: 0,
                }}
              />

              <div style={{ transform: showChat ? 'scale(0.42)' : 'scale(0.85)', transition: 'transform 0.5s ease', zIndex: 1 }}>
                <JarvisEye state={jarvisState} />
              </div>
            </div>

            {/* Welcome text when no chat */}
            {!showChat && (
              <div
                style={{
                  textAlign: 'center',
                  padding: '0 24px 32px',
                  animation: 'slide-up 0.6s ease',
                }}
              >
                <h1
                  style={{
                    fontFamily: 'var(--font-exo2, sans-serif)',
                    fontSize: 28,
                    fontWeight: 200,
                    letterSpacing: '0.2em',
                    color: '#00d4ff',
                    textShadow: '0 0 24px #00d4ff44',
                    marginBottom: 8,
                  }}
                >
                  AT YOUR SERVICE, SIR
                </h1>
                <p
                  style={{
                    fontFamily: 'var(--font-rajdhani, sans-serif)',
                    fontSize: 14,
                    color: '#2a5a78',
                    letterSpacing: '0.15em',
                    lineHeight: 1.5,
                  }}
                >
                  Speak or type a command to begin. I am ready to assist.
                </p>

                {/* Quick suggestion chips */}
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: 8,
                    marginTop: 24,
                    flexWrap: 'wrap',
                    maxWidth: 600,
                    margin: '24px auto 0',
                  }}
                >
                  {[
                    'Schedule a meeting for tomorrow',
                    'Show my agenda for today',
                    'Run system diagnostics',
                    'Analyse this code',
                  ].map((chip) => (
                    <button
                      key={chip}
                      onClick={() => handleSend(chip)}
                      style={{
                        padding: '6px 14px',
                        fontSize: 11,
                        fontFamily: 'var(--font-geist-mono, monospace)',
                        color: '#5a9ab8',
                        background: 'rgba(0, 212, 255, 0.04)',
                        border: '1px solid rgba(0, 212, 255, 0.12)',
                        borderRadius: 3,
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                        letterSpacing: '0.03em',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = 'rgba(0, 212, 255, 0.4)';
                        e.currentTarget.style.color = '#00d4ff';
                        e.currentTarget.style.boxShadow = '0 0 12px rgba(0, 212, 255, 0.1)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = 'rgba(0, 212, 255, 0.12)';
                        e.currentTarget.style.color = '#5a9ab8';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    >
                      {chip}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Chat Feed */}
            {showChat && (
              <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                <ChatFeed messages={messages} />
              </div>
            )}
          </div>

          {/* Command Bar */}
          <CommandBar
            onSend={handleSend}
            onMicToggle={handleMicToggle}
            barState={barState}
          />
        </div>

        {/* Right: Side Panel */}
        <SidePanel />
      </div>
    </div>
  );
}
