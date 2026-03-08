export default function Contact() {
  return (
    <section id="contact">
      <div className="section-label" style={{ justifyContent: "center" }}>
        Let&apos;s work together
      </div>
      <h2 className="contact-title reveal">
        Got a project
        <br />
        in mind<span style={{ color: "var(--accent)" }}>?</span>
      </h2>
      <p
        className="reveal"
        style={{
          color: "var(--text-dim)",
          maxWidth: 500,
          margin: "0 auto 48px",
          fontSize: 14,
          lineHeight: 1.8,
        }}
      >
        I&apos;m available for freelance projects, full-time roles, and exciting
        collaborations. Let&apos;s build something extraordinary together.
      </p>
      <div className="contact-links reveal">
        <a
          href="mailto:scienctist.shabir@gmail.com"
          className="contact-link primary"
        >
          <span>✉</span> scienctist.shabir@gmail.com
        </a>
        <a
          href="https://github.com/shabirahmad1676"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-link"
        >
          <span>◎</span> GitHub
        </a>
        <a
          href="https://linkedin.com/in/shabir-ahmad-48237a247"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-link"
        >
          <span>◈</span> LinkedIn
        </a>
        <a href="tel:+923337923556" className="contact-link">
          <span>◉</span> +92 333 792 3556
        </a>
      </div>
    </section>
  );
}
