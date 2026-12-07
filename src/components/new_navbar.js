import React from "react";
import { Link, graphql, useStaticQuery } from "gatsby";
import "../styles/new_navstyles.css";

const DRUPAL_BASE_URL = "https://empathybytes.library.gatech.edu";

const Header = () => {
    // Same Empathy Bytes logo as the old navbar, served from Drupal
    const data = useStaticQuery(graphql`
        query NewNavbarLogoQuery {
            fileFile(filename: { eq: "empbytes.png" }) {
                uri {
                    url
                }
            }
        }
    `);
    const logoPath = data?.fileFile?.uri?.url;
    const logoUrl = logoPath ? `${DRUPAL_BASE_URL}${logoPath}` : null;

    return (
        <header className="site-header-tan">
            <div className="nav-container">
                <div className="nav-logo">
                    <Link to="/new-home/" className="noUnderline" aria-label="Empathy Bytes home">
                        {logoUrl ? (
                            <img className="nav-logo-img" src={logoUrl} alt="Empathy Bytes Logo" />
                        ) : (
                            "Empathy Bytes"
                        )}
                    </Link>
                </div>

                <nav className="nav-links">
                    <Link to="/new_projects" className="nav-link-item">Projects</Link>
                    <Link to="/new_teamspage" className="nav-link-item">Teams</Link>
                    <Link to="/new_about" className="nav-link-item">About</Link>
                </nav>
            </div>
        </header>
    );
};

export default Header;