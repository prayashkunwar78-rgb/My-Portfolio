import { personal, socialLinks } from "@/app/data/portfolio";
import Icon from "./Icons";

export default function Footer() {
  // UTC avoids a server/client year mismatch around the local New Year boundary.
  const year = new Date().getUTCFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <p className="footer-name">{personal.name}</p>
            <p className="footer-role">{personal.title}</p>
          </div>

          <div className="footer-socials">
            {socialLinks.map((link) => (
              <a
                className="footer-link"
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

        <div className="footer-bottom">
          <p>© {year} {personal.name}. All rights reserved.</p>
          <a className="back-to-top" href="#top">
            Back to Top
            <Icon name="arrow-up" />
          </a>
        </div>
      </div>
    </footer>
  );
}
