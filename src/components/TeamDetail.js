import React from "react";
import { Link } from "gatsby";
import NewNavbar from "./new_navbar";
import NewFooter from "./new_footer";
import ImageCarousel from "./ImageCarousel";
import PageHeader from "./pageHeader";
import placeholder from "../images/subteam-icons/webteam-icons/image-placeholder.jpeg";
import "../styles/new_navstyles.css";
import "../styles/colors.css";
import "../styles/page-header.css";
import "../styles/all.css";
import "../styles/new_teamdetail.css";

const DRUPAL_URL = "https://empathybytes.library.gatech.edu";

/**
 * Turns a Drupal HG Image node (e.g. "Web Team Photo") into { src, alt }.
 * Use with the `teamPhoto: nodeHgImage(...)` page query in src/pages/teams/*.js.
 */
export const getDrupalPhoto = (node) => {
    const url = node?.relationships?.field_hg_images?.[0]?.uri?.url;
    return {
        src: url ? DRUPAL_URL + url : null,
        alt: node?.field_hg_images?.[0]?.alt || node?.title || "",
    };
};

/**
 * Shared layout for the redesigned team pages (src/pages/teams/*.js).
 * Follows the structure of src/pages/new_teamdetail.js.
 *
 * @param {Object} props.team
 * @param {string} props.team.title - Page title, e.g. "Web Team".
 * @param {string[]} props.team.description - "About us" paragraphs.
 * @param {string} [props.team.photo] - Team photo URL (from Drupal, via getDrupalPhoto).
 * @param {string} [props.team.photoAlt] - Alt text for the featured image.
 * @param {{image: string, alt: string}[]} [props.team.work] - Carousel images.
 * @param {{id: string, title: string}[]} [props.team.videos] - YouTube videos (id = video id).
 */
export default function TeamDetail({ team }) {
    const { title, description = [], photo, photoAlt, work = [], videos = [] } = team;

    return (
        <>
            <NewNavbar />

            <div className="team-header">
                <Link to="/new_teamspage" className="back-link">
                    ← Back to Teams
                </Link>

                <PageHeader title={title} />
            </div>

            <div className="newteamdetail-page">
                <section className="team-about" aria-labelledby="about-title">
                    <div className="team-about-inner">
                        <h2 id="about-title" className="team-about-title">About us</h2>
                        <div className="team-about-columns">
                            {description.map((paragraph, i) => (
                                <p key={i}>{paragraph}</p>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="team-photo-section" aria-label="Meet the team">
                    <img
                        className="teamdetail-photo"
                        src={photo || placeholder}
                        alt={photoAlt || `The ${title}`}
                    />
                </section>

                <section className="section ourwork" aria-labelledby="work-title">
                    <div className="newteamdetail-head">
                        <h2 id="work-title">Check out some of our work!</h2>
                        <Link to="/new_projects" className="ourwork-button">Our Projects</Link>
                    </div>
                    <ImageCarousel images={work} />

                    {videos.length > 0 && (
                        <div className="team-videos">
                            {videos.map((video) => (
                                <figure className="team-video" key={video.id}>
                                    <div className="team-video-frame">
                                        <iframe
                                            src={`https://www.youtube.com/embed/${video.id}`}
                                            title={video.title}
                                            frameBorder="0"
                                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                            allowFullScreen
                                        />
                                    </div>
                                    <figcaption>{video.title}</figcaption>
                                </figure>
                            ))}
                        </div>
                    )}
                </section>
            </div>

            <NewFooter />
        </>
    );
}
