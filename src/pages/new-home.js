import * as React from "react";
import { graphql, Link } from "gatsby";

// Shared components used across the website
import NewNavbar from "../components/new_navbar";
import ImageCarousel from "../components/ImageCarousel";

// Homepage-specific components
import HomeHero from "../home/HomeHero";
import HomeAbout from "../home/HomeAbout";
import HomeJoin from "../home/HomeJoin";

// Website and homepage styling
import "../styles/new-home.css";
import "../styles/all.css";

// Local images used as fallbacks
import splash1 from "../images/homepage/splash1.jpg";
import splash2 from "../images/homepage/splash2.jpg";
import teampic from "../images/homepage/teampic.jpg";
import githubIcon from "../images/socialmedia-icons/github_icon.png";
import instagramIcon from "../images/socialmedia-icons/instagram_icon.png";
import linkedinIcon from "../images/socialmedia-icons/linkedin_icon.png";
import youtubeIcon from "../images/socialmedia-icons/youtube_icon.png";

const DRUPAL_URL = "https://empathybytes.library.gatech.edu";

/*
 * Homepage Image Selection
 *
 * To change the carousel images:
 * 1. Find or upload an image in Drupal.
 * 2. Copy its exact media name.
 * 3. Add or replace the name below.
 *
 * The images appear in the order listed.
 */
const homepageImageNames = [
  "8_FlagsTechAtlanta.jpg",
  "4_CentennialPark.jpg",
  "9_CentennialSummer.jpg",
];

/*
 * Homepage Content
 *
 * Update the text, links, and hero image here.
 * Each component receives its content through props.
 */
const homeContent = {
  hero: {
    image: splash1,
    alt: "EmpathyBytes homepage banner",
    titleIntro: "Welcome to",
    title: "Empathy Bytes!",
    subtitle:
      "We're a Georgia Tech VIP working to create and document lived student experiences.",
  },

  about: {
    title: "About Us",
    description:
      "We explore how multimedia and emerging technologies can enhance empathy and understanding as we create digital scholarship. Our work documents the stories of diverse communities in Georgia and beyond! We’re using technology to deepen empathy, expand access to resources, help us understand new perspectives, solve problems, and be better people in a world full of daily challenges.",
    link: "/new_about",
    linkText: "Read More →",
  },

  join: {
    title: "How to Join",
    description:
      "Interested in joining EmpathyBytes? We're always looking for students interested in technology, storytelling, and creating meaningful experiences.",
    steps: [
      "Explore our projects and learn about the different teams.",
      "Find an area that matches your interests and skills.",
      "Reach out to the team for information about joining.",
    ],
  },
};

// Fallback images if no selected Drupal media is available
const fallbackImages = [
  { image: splash1, alt: "EmpathyBytes project" },
  { image: splash2, alt: "Georgia Tech campus" },
  { image: teampic, alt: "EmpathyBytes team" },
];

/*
 * Drupal image paths may be relative or absolute.
 * Convert relative paths into URLs on the Drupal website.
 */
function getDrupalImageUrl(path) {
  if (!path) {
    return null;
  }

  if (path.startsWith("https://") || path.startsWith("http://")) {
    return path;
  }

  return `${DRUPAL_URL}${path.startsWith("/") ? "" : "/"}${path}`;
}

/*
 * Homepage Layout
 *
 * Homepage sections: src/home/
 * Shared carousel: src/components/ImageCarousel.js
 *
 * Gatsby provides Drupal query results through the data prop.
 */
export default function IndexPage({ data }) {
  const { hero, about, join } = homeContent;

  const drupalImages = data?.allMediaHgImage?.nodes || [];

  // Select the Drupal images in the configured order.
  const selectedImages = homepageImageNames
    .map((name) => drupalImages.find((item) => item.name === name))
    .filter(Boolean)
    .map((item) => ({
      image: getDrupalImageUrl(
        item.relationships?.field_media_hg_image?.uri?.url
      ),
      alt: item.field_media_hg_image?.alt || item.name,
    }))
    .filter((item) => item.image);

  // Keep local images available if Drupal media is missing.
  const gallery =
    selectedImages.length > 0 ? selectedImages : fallbackImages;

  return (
    <>
      <NewNavbar />
      {/* Hero Section */}
      <HomeHero {...hero} />

      {/* About Us Section */}
      <HomeAbout {...about} />

      {/* Drupal-powered Image Carousel */}
      <section
        className="home-gallery"
        aria-label="EmpathyBytes gallery"
      >
        <ImageCarousel images={gallery} />
      </section>

      {/* How to Join Section */}
      <HomeJoin {...join} />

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

/*
 * Gatsby GraphQL Page Query
 *
 * Retrieves image media, file URLs, and alt text from Drupal.
 * The carousel displays only the images selected above.
 */
export const query = graphql`
  query HomepageDrupalImages {
    allMediaHgImage {
      nodes {
        id
        name
        field_media_hg_image {
          alt
        }
        relationships {
          field_media_hg_image {
            uri {
              url
            }
          }
        }
      }
    }
  }
`;

export const Head = () => (
  <>
    <link
      rel="icon"
      type="image/png"
      href="https://educast.library.gatech.edu/static/empbytes-8c9db7ee75f110e619f7d85cb8b170c5.jpg"
    />
    <title>Home | EmpathyBytes</title>
  </>
);
