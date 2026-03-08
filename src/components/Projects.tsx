const projects = [
  {
    num: "01",
    name: "ResQ / Fleet Guard",
    desc: 'A mission-critical safety SDK that uses background accelerometer data to detect falls and automate SOS messaging. Architected a fault-tolerant "Dead Man\'s Switch" using Supabase Edge Functions for guaranteed alert delivery. Integrated RevenueCat for subscriptions and Foreground Services for persistent tracking.',
    stack: [
      "React Native",
      "Background Services",
      "Supabase Edge Functions",
      "RevenueCat",
      "Sensor Fusion",
    ],
    link: "https://play.google.com/store/apps/details?id=com.shabir123.resq",
    featured: true,
  },
  {
    num: "02",
    name: "Montra AI",
    desc: "AI-powered expense tracker with Llama 3 Vision for receipt scanning, multi-wallet management, and a context-aware financial assistant delivering personalized budgeting advice.",
    stack: ["React Native", "Llama 3", "Groq API", "Firebase"],
    link: "https://github.com/Shabirahmad1676/ExpenseTracker",
  },
  {
    num: "03",
    name: "Town Management",
    desc: "Full-stack SaaS for real estate with a Next.js admin dashboard and Expo mobile app. Features custom installment plans, automated plot transfers, and strict RBAC for Admins, Managers, and Accountants.",
    stack: ["Next.js", "React Native", "Supabase", "Radix UI"],
    link: "https://github.com/Shabirahmad1676/TownManagment",
  },
  {
    num: "04",
    name: "TailorX",
    desc: "SaaS platform for tailor shops to digitize customer measurements and order tracking. Real-time database management with secure authentication and shop owner workflows.",
    stack: ["React Native", "Supabase", "Tailwind CSS"],
    link: "https://play.google.com/store/apps/details?id=com.bytesflux.tailor",
  },
  {
    num: "05",
    name: "Smart Ads AR",
    desc: "End-to-end AR platform bridging physical billboards with digital engagement. Marker-based tracking with ViroAR for instant digital interactions, plus a real-time analytics dashboard to visualize conversion funnels and ROI.",
    stack: ["ViroAR", "Mapbox", "React 19"],
    link: "https://github.com/Shabirahmad1676/ViroWithExpo",
  },
];

export default function Projects() {
  return (
    <section id="projects">
      <div className="section-label">Work</div>
      <h2 className="section-title reveal">
        Selected
        <br />
        <span className="dim">Projects</span>
      </h2>

      <div className="projects-grid">
        {projects.map((p) => (
          <a
            className={`project-card${p.featured ? " featured" : ""} reveal`}
            key={p.num}
            href={p.link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${p.name}`}
          >
            {p.featured ? (
              <>
                <div>
                  <div className="project-num">{p.num}</div>
                  <div className="project-name">{p.name}</div>
                  <p className="project-desc">{p.desc}</p>
                  <div className="project-stack">
                    {p.stack.map((s) => (
                      <span className="stack-tag" key={s}>
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <div
                    style={{
                      width: 200,
                      height: 200,
                      border: "1px solid var(--border)",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      position: "relative",
                    }}
                  >
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        borderRadius: "50%",
                        background:
                          "conic-gradient(var(--accent) 0deg, transparent 360deg)",
                        animation: "spin 8s linear infinite",
                        opacity: 0.2,
                      }}
                    />
                    <span
                      style={{
                        fontFamily: "var(--font-head)",
                        fontSize: 48,
                        fontWeight: 800,
                        color: "var(--accent)",
                      }}
                    >
                      🛡
                    </span>
                  </div>
                </div>
                <div className="project-arrow">↗</div>
              </>
            ) : (
              <>
                <div className="project-num">{p.num}</div>
                <div className="project-name">{p.name}</div>
                <p className="project-desc">{p.desc}</p>
                <div className="project-stack">
                  {p.stack.map((s) => (
                    <span className="stack-tag" key={s}>
                      {s}
                    </span>
                  ))}
                </div>
                <div className="project-arrow">↗</div>
              </>
            )}
          </a>
        ))}
      </div>
    </section>
  );
}
