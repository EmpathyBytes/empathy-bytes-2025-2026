import React from "react";
import { Link } from "gatsby";
import NewNavbar from "../components/new_navbar";
import NewFooter from "../components/new_footer";
import ImageCarousel from "../components/ImageCarousel";
import placeholder from "../images/subteam-icons/webteam-icons/image-placeholder.jpeg";
import "../styles/new_navstyles.css";
import "../styles/all.css";
import "../styles/new_teamdetail.css";
import PageHeader from "../components/pageHeader";

const DRUPAL_URL = "https://empathybytes.library.gatech.edu";

const getImageUrl = (field) =>
    field?.uri?.url ? DRUPAL_URL + field.uri.url : placeholder;

function NewTeamDetail() {
    // Placeholder content. Later this comes from the Drupal query via `data`.
    const team = {
        title: "Team Detail",
        description: "Lorem ipsum dolor sit amet consectetur adipiscing elit.",
        photo: null,
    };

    const images = [1, 2, 3, 4].map((n) => ({
        image: placeholder,
        alt: `Project ${n}`,
    }));

    return (
        <>
            <NewNavbar />

            <div className="team-header">
                <Link to="/new_teamspage" className="back-link">
                    ← Back to Teams
                </Link>

                <PageHeader title={team.title} />
            </div>

            <div className="newteamdetail-page">

                <section className="section" aria-labelledby="about-title">
                    <h2 id="about-title">About us</h2>
                    <p>{team.description}</p>
                </section>

                <section className="team-photo-section" aria-label="Meet the team">
                  <img
                      className="teamdetail-photo"
                      src={getImageUrl(team.photo)}
                      alt="The team"
                  />
                </section>

                <section className="section ourwork" aria-labelledby="work-title">
                    <div className="newteamdetail-head">
                        <h2 id="work-title">Check out some of our work!</h2>
                        <a href="/projects" className="ourwork-button">Our Projects</a>
                    </div>
                    <ImageCarousel images={images} />
                </section>
            </div>

            <NewFooter />
                                </>
    );
}

// TODO: add a graphql page query here once Drupal has a team content type.
// See src/pages/projects/olympics/gallery.js for the pattern.

export default NewTeamDetail;

export const Head = () => <title>Team Detail | Empathy Bytes</title>;