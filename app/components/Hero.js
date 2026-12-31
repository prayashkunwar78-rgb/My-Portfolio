import Image from "next/image";
import { personal, socialLinks } from "@/app/data/portfolio";
import Button from "./Button";
import Icon from "./Icons";

export default function Hero() {
  return (
    <section className="hero section--plain" id="top" aria-labelledby="hero-name">
      <div className="container hero-grid">
        <div className="hero-identity">
          <p className="hero-eyebrow hero-animate" style={{ "--delay": "40ms" }}>
            {personal.locationShort}
          </p>
          <h1
            className="hero-name hero-animate"
            id="hero-name"
            style={{ "--delay": "100ms" }}
          >
            {personal.name}
          </h1>
          <p className="hero-role hero-animate" style={{ "--delay": "160ms" }}>
            {personal.title}
          </p>
        </div>

        <div className="hero-body">
          <h2 className="hero-headline">
            <span className="hero-animate" style={{ "--delay": "220ms" }}>
              {personal.headlineLead}
            </span>
            <span
              className="accent-text hero-animate"
              style={{ "--delay": "300ms" }}
            >
              {personal.headlineAccent}
            </span>
          </h2>
          <p
            className="hero-intro hero-animate"
            style={{ "--delay": "380ms" }}
          >
            {personal.heroIntro}
          </p>

          <div
            className="hero-actions hero-animate"
            style={{ "--delay": "460ms" }}
          >
            <Button href="#work" icon="arrow-right">
              View Featured Project
            </Button>
            <Button
              href={personal.cv.path}
              download={personal.cv.filename}
              variant="secondary"
              icon="download"
            >
              Download Résumé
            </Button>
          </div>

          <div
            className="hero-socials hero-animate"
            style={{ "--delay": "540ms" }}
          >
            {socialLinks.map((link) => (
              <a
                className="social-link"
                key={link.name}
                href={link.href}
                target={link.icon === "mail" ? undefined : "_blank"}
                rel={link.icon === "mail" ? undefined : "noopener noreferrer"}
                aria-label={
                  link.icon === "mail"
                    ? undefined
                    : `${link.label} (opens in a new tab)`
                }
              >
                <Icon name={link.icon} />
                {link.name}
              </a>
            ))}
          </div>
        </div>

        <div
          className="portrait-frame hero-animate"
          style={{ "--delay": "180ms" }}
        >
          <div className="portrait-image-wrap">
            <Image
              src={personal.profileImage}
              alt={`Portrait of ${personal.name}, ${personal.title}`}
              width={760}
              height={950}
              preload
              fetchPriority="high"
              sizes="(max-width: 1023px) 80px, 380px"
            />
          </div>
          <div className="portrait-caption">
            <span>{personal.name}</span>
            <span>{personal.locationShort}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
