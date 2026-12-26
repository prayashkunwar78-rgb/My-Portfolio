import { contact, socialLinks } from "@/app/data/portfolio";
import CopyEmailButton from "./CopyEmailButton";
import Icon from "./Icons";
import Reveal from "./Reveal";
import Section from "./Section";

export default function Contact() {
  return (
    <Section id="contact" label="06 / Contact" plain>
      <Reveal>
        <div className="contact-layout">
          <div>
            <h2 className="contact-heading" id="contact-heading">
              {contact.heading}
            </h2>
            <p className="contact-copy">{contact.description}</p>
            <div className="contact-email-row">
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
              .map((link) => (
                <a
                  className="social-link"
                  key={link.name}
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
