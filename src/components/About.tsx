const skills = [
  { name: "React Native", highlight: true },
  { name: "Next.js", highlight: true },
  { name: "TypeScript", highlight: true },
  { name: "Node.js" },
  { name: "Supabase" },
  { name: "Firebase" },
  { name: "MongoDB" },
  { name: "Llama 3", highlight: true },
  { name: "Groq API" },
  { name: "ViroAR" },
  { name: "Expo EAS" },
  { name: "TanStack Query" },
  { name: "Redux Toolkit" },
  { name: "Zustand" },
  { name: "Zod" },
  { name: "WebSockets" },
  { name: "RBAC", highlight: true },
  { name: "REST APIs" },
  { name: "GitHub Actions" },
  { name: "Figma" },
  { name: "NativeWind" },
  { name: "Tailwind CSS" },
  { name: "Radix UI" },
  { name: "MMKV" },
  { name: "Reanimated" },
  { name: "Clean Architecture" },
  { name: "DSA" },
];

export default function About() {
  return (
    <section id="about">
      <div className="section-label">Who I Am</div>
      <h2 className="section-title reveal">
        Crafting Digital
        <br />
        <span className="dim">Experiences</span>
      </h2>

      <div className="about-grid">
        <div className="about-text reveal">
          <p>
            I&apos;m a{" "}
            <strong>Full-Stack Software Engineer &amp; Mobile Architect</strong>{" "}
            based in Pakistan with a passion for building systems that are not
            only functional — but exceptional.
          </p>
          <p>
            My work lives at the intersection of{" "}
            <strong>mobile performance</strong>,{" "}
            <strong>cloud architecture</strong>, and{" "}
            <strong>AI integration</strong>. Whether it&apos;s a safety SDK that
            detects falls in real-time, or an AI-powered expense tracker that
            scans receipts, I build tools that solve real problems.
          </p>
          <p>
            Currently pursuing a <strong>BS in Computer Science</strong> at UET
            Mardan, while shipping production apps that have been used by real
            people in the real world.
          </p>
        </div>

        <div className="reveal">
          <p
            style={{
              color: "var(--text-dim)",
              fontSize: 12,
              textTransform: "uppercase",
              letterSpacing: "0.15em",
              marginBottom: 20,
            }}
          >
            Technical Arsenal
          </p>
          <div className="skills-cloud">
            {skills.map((s) => (
              <span
                key={s.name}
                className={`skill-tag${s.highlight ? " highlight" : ""}`}
              >
                {s.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
