import React from "react";
import "../styles/new_details.css";
import { graphql, Link } from "gatsby";
import NewNavbar from "../components/new_navbar";
import PageHeader from "../components/pageHeader";
import "../styles/colors.css";

import githubIcon from "../images/socialmedia-icons/github_icon.png";
import instagramIcon from "../images/socialmedia-icons/instagram_icon.png";
import linkedinIcon from "../images/socialmedia-icons/linkedin_icon.png";
import youtubeIcon from "../images/socialmedia-icons/youtube_icon.png";

const DRUPAL_BASE_URL = "https://empathybytes.library.gatech.edu";

//pageContext holds info when a page is created in gatsby-node.js
//Waiting on more from media team since this page is very basic
//may need to make components for the image + description
//NOTE: description is just a placeholder atm, but images and title display
export default function ProjectDetailsPage({ data, pageContext }) {
  // Only set when the page was created for a specific project
  const projectId = pageContext?.id;

  // Find the matching project; undefined if visited directly
  const project = projectId
    ? data.collections.nodes.find((node) => node.id === projectId)
    : null;

  const imagePath = project?.relationships?.field_image?.uri?.url;
  const imageUrl = imagePath ? DRUPAL_BASE_URL + imagePath : undefined;
  

  return (
    <>
      <NewNavbar />
      <div className="team-header">
        <Link to="/new_teamspage" className="back-link">
          ← Back to Projects
        </Link>

        <PageHeader title={project?.title || "Project Detail"} />
      </div>

      <main className="project-details-container">
        {/*image and description if project loaded, otherwise default */}
        <section className="project-content">
          <div className="project-image-placeholder">
            {imageUrl ? (
              <img
                className="project-image"
                src={imageUrl}
                alt={project?.title || "Project image"}
              />
            ) : (
              <span>Image placeholder</span>
            )}
          </div>

          <p className="project-description-placeholder">
            {project?.body?.summary ||
              "Placeholder text for the project description."}
          </p>
        </section>
      </main>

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
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                <img src={instagramIcon} alt="Instagram" width="20" height="20" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">
                <img src={youtubeIcon} alt="YouTube" width="20" height="20" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                <img src={linkedinIcon} alt="LinkedIn" width="20" height="20" />
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                <img src={githubIcon} alt="GitHub" width="20" height="20" />
              </a>
            </div>
          </div>
        </div>
      </footer>

    </>
  );
}

export const query = graphql`
  query ProjectDetailsQuery {
    collections: allNodeCollection {
      nodes {
        id
        title
        body {
          summary
        }
        path {
          alias
        }
        relationships {
          field_image {
            uri {
              url
            }
          }
        }
      }
    }
  }
`;

// sets browser tab title
export const Head = ({ data, pageContext }) => {
  const project = pageContext?.id
    ? data.collections.nodes.find((node) => node.id === pageContext.id)
    : null;
  return <title>{project?.title || "Project Detail"} | Empathy Bytes</title>;
};