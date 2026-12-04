import Image from "next/image";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <Image
          src="/pfp.jpg"
          alt="Riya Venkat"
          width={160}
          height={160}
          className="profile-photo"
          priority
        />

        <p className="eyebrow">
          COMPUTER SCIENCE • AI/ML • SOFTWARE ENGINEERING
        </p>

        <h1>
          Hi, I'm <span>Riya Venkat</span>
        </h1>

        <p className="hero-description">
          I build AI-powered applications, full-stack systems, and
          data-driven tools with a focus on practical software engineering.
        </p>

        <p className="hero-availability">
          Seeking 2027 Software Engineering Opportunities
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="button primary">
            View My Projects
          </a>

          <a
            href="https://github.com/riyav-star"
            target="_blank"
            rel="noopener noreferrer"
            className="button secondary"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/riya-venkat-125958220"
            target="_blank"
            rel="noopener noreferrer"
            className="button secondary"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
