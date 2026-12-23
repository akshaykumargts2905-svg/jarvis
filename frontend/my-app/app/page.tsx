"use client";

import { useEffect, useState } from "react";

const menu = [
  { name: "Overview", icon: "⌂" },
  { name: "AI Assistant", icon: "◉" },
  { name: "Voice Control", icon: "♫" },
  { name: "Memory", icon: "▣" },
  { name: "Automation", icon: "⚡" },
  { name: "System Monitor", icon: "▤" },
  { name: "History", icon: "◷" },
  { name: "Settings", icon: "⚙" },
];

const actions = [
  {
    icon: "◉",
    name: "AI Chat",
    detail: "Talk with JARVIS",
    color: "purple",
    page: "AI Assistant",
  },
  {
    icon: "▤",
    name: "System Info",
    detail: "Monitor your PC",
    color: "blue",
    page: "System Monitor",
  },
  {
    icon: "⚙",
    name: "Automation",
    detail: "Manage workflows",
    color: "green",
    page: "Automation",
  },
  {
    icon: "▣",
    name: "Memory",
    detail: "Saved information",
    color: "orange",
    page: "Memory",
  },
  {
    icon: "♫",
    name: "Voice Control",
    detail: "Voice interface",
    color: "pink",
    page: "Voice Control",
  },
  {
    icon: "✦",
    name: "Productivity",
    detail: "Your daily tasks",
    color: "cyan",
    page: "Automation",
  },
];

const activity = [
  ["✓", "System interface initialized", "Just now"],
  ["◉", "JARVIS dashboard opened", "2 min ago"],
  ["⚙", "Automation module ready", "5 min ago"],
  ["▣", "Memory module initialized", "8 min ago"],
];

export default function Home() {
  const [active, setActive] = useState("Overview");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<string[]>([]);
  const [time, setTime] = useState("");
  const [date, setDate] = useState("");
  const [listening, setListening] = useState(false);
  const [dark, setDark] = useState(true);

  useEffect(() => {
    const updateClock = () => {
      setTime(
        new Date().toLocaleTimeString("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        }),
      );
      setDate(
        new Date().toLocaleDateString("en-IN", {
          weekday: "short",
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
      );
    };

    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  const sendMessage = () => {
    if (!message.trim()) return;
    setMessages((previous) => [...previous, message.trim()]);
    setMessage("");
  };

  const navigate = (page: string) => {
    setActive(page);
    setListening(false);
  };

  return (
    <main className={`jarvis-app ${dark ? "dark-mode" : "light-mode"}`}>
      {/* SIDEBAR */}

      <aside className="sidebar">
        <div className="brand">
          <div className="brand-logo">
            <span>J</span>
            <i />
          </div>
          <h1>JARVIS</h1>
          <p>PERSONAL AI SYSTEM</p>
          <small>INTELLIGENCE • AUTOMATION</small>
        </div>

        <div className="sidebar-label">MAIN MENU</div>

        <nav className="navigation">
          {menu.map((item) => (
            <button
              key={item.name}
              onClick={() => navigate(item.name)}
              className={`nav-item ${active === item.name ? "active" : ""}`}
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.name}</span>
              {active === item.name && <span className="active-dot" />}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="theme-box">
            <span>◐ Appearance</span>
            <button onClick={() => setDark(!dark)}>
              {dark ? "Dark" : "Light"}
            </button>
          </div>

          <div className="connection-box">
            <span className="online-dot" />
            <div>
              <b>System Online</b>
              <small>Interface operational</small>
            </div>
          </div>

          <div className="user-profile">
            <div className="user-avatar">U</div>
            <div>
              <b>Commander</b>
              <small>Administrator</small>
            </div>
            <span>•••</span>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}

      <section className="main-content">
        {/* HEADER */}

        <header className="topbar">
          <div>
            <div className="breadcrumb">
              JARVIS / WORKSPACE / {active.toUpperCase()}
            </div>
            <h2>{active === "Overview" ? "Command Center" : active}</h2>
            <p>Your intelligent personal workspace.</p>
          </div>

          <div className="topbar-right">
            <div className="clock-box">
              <span>▦</span>
              <div>
                <b>{date || "Loading..."}</b>
                <small>LOCAL DATE</small>
              </div>
            </div>
            <div className="clock-box">
              <span>◷</span>
              <div>
                <b>{time || "--:--:--"}</b>
                <small>LOCAL TIME</small>
              </div>
            </div>
            <div className="notification">
              ♧<i />
            </div>
          </div>
        </header>

        {/* DASHBOARD */}

        {active === "Overview" && (
          <>
            <div className="welcome-row">
              <div>
                <h2>
                  Good day, Commander <span>✦</span>
                </h2>
                <p>
                  I am <b>JARVIS</b>. Your personal intelligence system is
                  ready.
                </p>
              </div>
              <div className="system-pill">
                <span className="online-dot" /> ALL SYSTEMS READY
              </div>
            </div>

            <div className="dashboard-grid">
              <div className="center-column">
                {/* AI REACTOR */}

                <section className="reactor-panel">
                  <div className="reactor-top">
                    <span>◉ CENTRAL INTELLIGENCE CORE</span>
                    <span className="live-tag">● LIVE INTERFACE</span>
                  </div>

                  <div className="reactor-layout">
                    <div className="reactor-info">
                      <span className="eyebrow">PERSONAL AI ENGINE</span>
                      <h2>
                        Intelligence
                        <br />
                        <span>Beyond Limits.</span>
                      </h2>
                      <p>One intelligent system for your digital world.</p>
                      <button
                        className="primary-button"
                        onClick={() => navigate("AI Assistant")}
                      >
                        INITIALIZE CHAT <span>→</span>
                      </button>
                    </div>

                    <div className="reactor">
                      <div className="reactor-orbit orbit-one" />
                      <div className="reactor-orbit orbit-two" />
                      <div className="reactor-orbit orbit-three" />
                      <div className="reactor-core">
                        <span>J</span>
                        <small>AI CORE</small>
                      </div>
                      <div className="reactor-dot dot-one" />
                      <div className="reactor-dot dot-two" />
                    </div>
                  </div>

                  <div className="reactor-footer">
                    <span>NEURAL NETWORK</span>
                    <span>LOCAL ENGINE: STANDBY</span>
                    <span>SECURITY: ENABLED</span>
                  </div>
                </section>

                {/* QUICK ACTIONS */}

                <section className="section-block">
                  <div className="section-heading">
                    <div>
                      <span className="heading-icon">✦</span>
                      <h3>Quick Actions</h3>
                    </div>
                    <span className="muted">ACCESS MODULES →</span>
                  </div>

                  <div className="action-grid">
                    {actions.map((action) => (
                      <button
                        key={action.name}
                        className={`action-card ${action.color}`}
                        onClick={() => navigate(action.page)}
                      >
                        <span className="action-icon">{action.icon}</span>
                        <b>{action.name}</b>
                        <small>{action.detail}</small>
                        <span className="card-arrow">↗</span>
                      </button>
                    ))}
                  </div>
                </section>

                {/* LOWER PANELS */}

                <div className="lower-grid">
                  <section className="glass-panel">
                    <div className="panel-heading">
                      <h3>◷ Recent Activity</h3>
                      <button onClick={() => navigate("History")}>
                        VIEW ALL →
                      </button>
                    </div>

                    {activity.map((item, index) => (
                      <div className="activity-row" key={index}>
                        <span className="activity-icon">{item[0]}</span>
                        <p>{item[1]}</p>
                        <small>{item[2]}</small>
                      </div>
                    ))}
                  </section>

                  <section className="glass-panel">
                    <div className="panel-heading">
                      <h3>✧ AI Capabilities</h3>
                    </div>

                    <div className="capability-grid">
                      {[
                        "Smart Chat",
                        "AI Memory",
                        "Voice Interface",
                        "Automation",
                        "Coding Help",
                        "System Control",
                      ].map((item) => (
                        <div className="capability" key={item}>
                          <span>✦</span>
                          {item}
                        </div>
                      ))}
                    </div>
                  </section>
                </div>
              </div>

              {/* RIGHT COLUMN */}

              <div className="right-column">
                <section className="glass-panel system-panel">
                  <div className="panel-heading">
                    <h3>
                      <span className="online-dot" /> System Status
                    </h3>
                    <span className="live-tag">DEMO DATA</span>
                  </div>

                  <div className="system-stats">
                    {[
                      ["CPU", "12%", "◈", "12"],
                      ["RAM", "67%", "▦", "67"],
                      ["Storage", "45%", "▣", "45"],
                      ["Network", "Online", "⌁", "80"],
                    ].map((item) => (
                      <div className="stat-item" key={item[0]}>
                        <div
                          className="stat-ring"
                          style={
                            {
                              "--progress": `${item[3]}%`,
                            } as React.CSSProperties
                          }
                        >
                          {item[2]}
                        </div>
                        <b>{item[1]}</b>
                        <small>{item[0]}</small>
                      </div>
                    ))}
                  </div>

                  <div className="monitor-graph">
                    <svg viewBox="0 0 300 65" preserveAspectRatio="none">
                      <path
                        d="M0 45 Q30 40 50 20 T100 35 T150 25 T200 40 T250 15 T300 25"
                        fill="none"
                        stroke="#00d9ff"
                        strokeWidth="2"
                      />
                      <path
                        d="M0 45 Q30 40 50 20 T100 35 T150 25 T200 40 T250 15 T300 25 L300 65 L0 65 Z"
                        fill="url(#graphFill)"
                      />
                      <defs>
                        <linearGradient
                          id="graphFill"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="0%"
                            stopColor="#008cff"
                            stopOpacity=".3"
                          />
                          <stop
                            offset="100%"
                            stopColor="#008cff"
                            stopOpacity="0"
                          />
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>
                  <p className="demo-label">
                    Illustrative monitoring values · Not live hardware data
                  </p>
                </section>

                <section className="glass-panel assistant-panel">
                  <div className="panel-heading">
                    <h3>✦ JARVIS Intelligence</h3>
                    <span className="online-dot" />
                  </div>

                  <div className="mini-robot">
                    <div className="robot-halo">
                      <span>◉</span>
                    </div>
                  </div>

                  <h3 className="assistant-title">Always at your service.</h3>
                  <p className="assistant-description">
                    Your intelligent digital companion.
                  </p>

                  {[
                    "AI Brain",
                    "Voice Interface",
                    "Memory System",
                    "Automation",
                  ].map((item) => (
                    <div className="check-row" key={item}>
                      <span>✓</span>
                      {item}
                    </div>
                  ))}

                  <button
                    className="voice-button"
                    onClick={() => navigate("Voice Control")}
                  >
                    ♫ &nbsp; OPEN VOICE CONTROL
                  </button>
                </section>

                <section className="glass-panel mini-panel">
                  <h3>NEURAL NETWORK</h3>
                  <p>Local AI integration</p>
                  <div className="network-status">
                    <span /> AWAITING OLLAMA CONNECTION
                  </div>
                </section>
              </div>
            </div>

            {/* CHAT INPUT */}

            <section className="bottom-chat">
              <button
                className="mic-button"
                onClick={() => navigate("Voice Control")}
              >
                ♫
              </button>
              <input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                placeholder="Ask JARVIS anything or type a command..."
              />
              <button className="send-button" onClick={sendMessage}>
                ➤
              </button>
            </section>

            {messages.length > 0 && (
              <div className="message-history">
                <b>Recent messages</b>
                {messages.slice(-3).map((msg, index) => (
                  <p key={index}>You: {msg}</p>
                ))}
                <small>
                  Messages are currently stored in temporary page state.
                </small>
              </div>
            )}
          </>
        )}

        {/* OTHER PAGES */}

        {active !== "Overview" && (
          <section className="module-page">
            <div className="module-header">
              <span>JARVIS INTELLIGENCE MODULE</span>
              <h2>{active}</h2>
              <p>Welcome to your {active.toLowerCase()} workspace.</p>
            </div>

            {active === "AI Assistant" && (
              <div className="module-card chat-module">
                <div className="module-robot">◉</div>
                <h2>Talk to JARVIS</h2>
                <p>
                  AI conversation interface is ready for backend integration.
                </p>
                <div className="chat-conversation">
                  {messages.map((msg, i) => (
                    <p key={i}>You: {msg}</p>
                  ))}
                  {messages.length === 0 && (
                    <p>Start a conversation by typing below.</p>
                  )}
                </div>
                <div className="module-input">
                  <input
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                    placeholder="Type your message..."
                  />
                  <button onClick={sendMessage}>SEND →</button>
                </div>
              </div>
            )}

            {active === "Voice Control" && (
              <div className="module-card voice-module">
                <div className={`voice-orb ${listening ? "listening" : ""}`}>
                  <span>♫</span>
                </div>
                <h2>{listening ? "Listening..." : "Voice Interface"}</h2>
                <p>
                  {listening
                    ? "Demo listening state is active."
                    : "Activate the voice interface."}
                </p>
                <button
                  className="primary-button"
                  onClick={() => setListening(!listening)}
                >
                  {listening ? "STOP LISTENING" : "START LISTENING"}
                </button>
                <small>
                  Visual demo only. Speech recognition will be integrated later.
                </small>
              </div>
            )}

            {active !== "AI Assistant" && active !== "Voice Control" && (
              <div className="module-grid">
                {[
                  [
                    "✦",
                    "Module Overview",
                    `Manage your ${active.toLowerCase()} workspace.`,
                  ],
                  ["◈", "System Status", "Module interface is initialized."],
                  [
                    "⚙",
                    "Configuration",
                    "Settings and integration can be added here.",
                  ],
                ].map((item) => (
                  <div className="module-card" key={item[1]}>
                    <span>{item[0]}</span>
                    <h3>{item[1]}</h3>
                    <p>{item[2]}</p>
                    <small>READY FOR DEVELOPMENT</small>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        <footer className="footer">
          <span>JARVIS PERSONAL AI SYSTEM © 2026</span>
          <span>DESIGNED FOR INTELLIGENCE & AUTOMATION</span>
        </footer>
      </section>
    </main>
  );
}
