import Image from "next/image";
import { personal, socialLinks } from "@/app/data/portfolio";
import Button from "./Button";
import Icon from "./Icons";

export default function Hero() {
  return (
    <section className="hero section--plain" id="top" aria-labelledby="hero-name">
      <div className="container hero-grid">
        <div className="hero-identity hero-entrance">
          <h1 className="hero-name" id="hero-name">
            {personal.name}
          </h1>
          <p className="hero-role">{personal.title}</p>
        </div>

        <div className="hero-body hero-entrance hero-entrance--delay">
          <h2 className="hero-headline">
            {personal.headlineLead}
            <span className="accent-text">{personal.headlineAccent}</span>
          </h2>
          <p className="hero-intro">{personal.heroIntro}</p>

          <div className="hero-actions">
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

          <div className="hero-socials">
            {socialLinks.map((link) => (
              <a
                className="social-link"
                key={link.name}
                href={link.href}
                target={link.icon === "mail" ? undefined : "_blank"}
                rel={link.icon === "mail" ? undefined : "noopener noreferrer"}
                aria-label={
                  link.icon === "mail" ? undefined : `${link.label} (opens in a new tab)`
                }
              >
                <Icon name={link.icon} />
                {link.name}
              </a>
            ))}
          </div>
        </div>

        <div className="portrait-frame hero-entrance">
          <div className="portrait-image-wrap">
            <Image
              src={personal.profileImage}
              alt={`Portrait of ${personal.name}, ${personal.title}`}
              width={760}
              height={950}
              priority
              sizes="(max-width: 1023px) 76px, 380px"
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
