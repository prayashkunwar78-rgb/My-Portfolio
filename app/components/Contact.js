import { contact, socialLinks } from "@/app/data/portfolio";
import CopyEmailButton from "./CopyEmailButton";
import Icon from "./Icons";
import Reveal from "./Reveal";
import Section from "./Section";

export default function Contact() {
  return (
    <Section id="contact" label="07 / Contact">
      <Reveal>
        <div className="contact-layout">
          <div>
            <h2
              className="contact-heading reveal-stagger"
              id="contact-heading"
              style={{ "--stagger-index": 0 }}
            >
              {contact.heading}
            </h2>
            <p
              className="contact-copy reveal-stagger"
              style={{ "--stagger-index": 1 }}
            >
              {contact.description}
            </p>
            <div
              className="contact-email-row reveal-stagger"
              style={{ "--stagger-index": 2 }}
            >
              <a
                className="contact-email-link"
                href={`mailto:${contact.email}`}
              >
                {contact.email}
              </a>
              <CopyEmailButton email={contact.email} />
            </div>
          </div>

          <div className="contact-socials">
            {socialLinks
              .filter((link) => link.icon !== "mail")
              .map((link, index) => (
                <a
                  className="social-link reveal-stagger"
                  key={link.name}
                  style={{ "--stagger-index": index + 2 }}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${link.label} (opens in a new tab)`}
                >
                  <Icon name={link.icon} />
                  {link.name}
                </a>
              ))}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
