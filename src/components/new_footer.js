import React from "react";
import { Link } from "gatsby";
import githubIcon from "../images/socialmedia-icons/github_icon.png";
import instagramIcon from "../images/socialmedia-icons/instagram_icon.png";
import linkedinIcon from "../images/socialmedia-icons/linkedin_icon.png";
import youtubeIcon from "../images/socialmedia-icons/youtube_icon.png";
import "../styles/new_footer.css";

/**
 * Shared footer for the redesigned ("new_") pages.
 * Edit this file to change the footer everywhere; styles live in styles/new_footer.css.
 */
export default function NewFooter() {
  return (
    <footer className="new-about-footer">
      <div className="new-about-footer-content">
        <div className="new-about-footer-brand">
          <h2>Empathy Bytes</h2>
          <p>A Georgia Tech VIP exploring technology, creativity, and community.</p>
        </div>

        <div className="new-about-footer-links">
          <h3>Explore</h3>
          <ul>
            <li><Link to="/new_projects">Projects</Link></li>
            <li><Link to="/new_teamspage">Teams</Link></li>
            <li><Link to="/new_about">About</Link></li>
          </ul>
        </div>

        <div className="new-about-footer-social">
          <h3>Follow Us!</h3>
          <div className="new-about-footer-icons">
            <a href="https://www.instagram.com/empathy_bytes/" target="_blank" rel="noopener noreferrer">
              <img src={instagramIcon} alt="Instagram" width="20" height="20" />
            </a>
            <a href="https://www.youtube.com/@georgiatechempathybytesvip" target="_blank" rel="noopener noreferrer">
              <img src={youtubeIcon} alt="YouTube" width="20" height="20" />
            </a>
            <a href="https://www.linkedin.com/company/empathybytes/posts/?feedView=all" target="_blank" rel="noopener noreferrer">
              <img src={linkedinIcon} alt="LinkedIn" width="20" height="20" />
            </a>
            <a href="https://github.com/EmpathyBytes"target="_blank" rel="noopener noreferrer">
              <img src={githubIcon} alt="GitHub" width="20" height="20" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
