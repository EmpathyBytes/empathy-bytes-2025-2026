import React from "react";
import { Link } from "gatsby";
import { FaInstagram, FaYoutube, FaLinkedin, FaGithub } from "react-icons/fa";
import "../styles/components/newfooter.css";

const EXPLORE_LINKS = [
  { label: "Projects", to: "/projects" },
  { label: "Teams", to: "/about#about-web" },
  { label: "About", to: "/about" },
];

const SOCIAL_LINKS = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/empathy_bytes/",
    Icon: FaInstagram,
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@georgiatechempathybytesvip/featured",
    Icon: FaYoutube,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/empathybytes/",
    Icon: FaLinkedin,
  },
  {
    name: "GitHub",
    href: "https://github.com/EmpathyBytes/empathy-bytes-2024",
    Icon: FaGithub,
  },
];

function NewFooter() {
  return (
    <footer className="new-footer">
      <div className="new-footer__container">
        <div className="new-footer__top">
          <div className="new-footer__brand">
            <h2 className="new-footer__title">Empathy Bytes</h2>
            <p className="new-footer__tagline">
              A Georgia Tech VIP exploring technology, creativity, and community.
            </p>
          </div>

          <div className="new-footer__columns">
            <nav className="new-footer__nav" aria-label="Footer navigation">
              <h3 className="new-footer__heading">Explore</h3>
              <ul className="new-footer__list">
                {EXPLORE_LINKS.map(({ label, to }) => (
                  <li key={label}>
                    <Link to={to} className="new-footer__link">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="new-footer__social">
              <h3 className="new-footer__heading">Follow Us!</h3>
              <ul className="new-footer__social-grid">
                {SOCIAL_LINKS.map(({ name, href, Icon }) => (
                  <li key={name}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={name}
                      className="new-footer__social-link"
                    >
                      <Icon className="new-footer__icon" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <hr className="new-footer__divider" />
      </div>
    </footer>
  );
}

export default NewFooter;