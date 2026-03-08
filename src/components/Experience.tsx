const experiences = [
  {
    date: "06/2025 – 10/2025",
    company: "BytesFlux · Peshawar",
    role: "React Native Developer",
    points: [
      "Architected scalable cross-platform mobile solutions using React Native and Expo for iOS and Android",
      "Integrated Supabase for robust backend services, implementing secure OAuth2 and real-time data sync",
      "Designed high-performance mobile UIs using NativeWind, reducing development time by 40%",
      "Optimized performance via virtualized lists and state management, reducing load times and battery usage",
    ],
  },
  {
    date: "01/2025 – 03/2025",
    company: "Bircube · Mardan",
    role: "Software Engineer Intern",
    points: [
      "Built React Native mobile applications with Firebase and Supabase integrations",
      "Contributed to UI/UX improvements using React Hooks, Context API, and Tailwind CSS",
      "Wrote reusable components, reducing code duplication across multiple projects",
    ],
  },
  {
    date: "11/2024 – 01/2025",
    company: "UET Mardan · Career Launchpad",
    role: "Web Developer Intern",
    points: [
      "Worked on full-stack development using React, Node.js, and MongoDB",
      "Implemented JWT/OAuth2 authentication and role-based access control",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience">
      <div className="section-label">Career</div>
      <h2 className="section-title reveal">
        Where I&apos;ve
        <br />
        <span className="dim">Worked</span>
      </h2>

      <div className="exp-list">
        {experiences.map((exp) => (
          <div className="exp-item reveal" key={exp.role}>
            <div className="exp-meta">
              <div className="exp-date">{exp.date}</div>
              <div className="exp-company">{exp.company}</div>
            </div>
            <div>
              <div className="exp-role">{exp.role}</div>
              <ul className="exp-points">
                {exp.points.map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
