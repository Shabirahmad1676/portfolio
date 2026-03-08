const ITEMS = [
  "React Native",
  "Next.js",
  "Supabase",
  "Node.js",
  "TypeScript",
  "AI Integration",
  "MERN Stack",
  "Mobile Architecture",
  "Firebase",
  "SaaS Platforms",
];

export default function Marquee() {
  // Duplicate items twice for seamless infinite scroll
  const track = [...ITEMS, ...ITEMS];

  return (
    <div className="marquee-wrap">
      <div className="marquee-track">
        {track.map((item, i) => (
          <div className="marquee-item" key={i}>
            {item} <span className="marquee-dot" />
          </div>
        ))}
      </div>
    </div>
  );
}
