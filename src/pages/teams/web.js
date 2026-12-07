import React from "react";
import { graphql } from "gatsby";
import TeamDetail, { getDrupalPhoto } from "../../components/TeamDetail";
import redesignTemplate from "../../images/subteam-icons/webteam-icons/webteam-assets/redesignTemplate.png";
import mishaRedesign from "../../images/subteam-icons/webteam-icons/webteam-assets/mishaRedesign.png";
import tiffanyRedesign from "../../images/subteam-icons/webteam-icons/webteam-assets/tiffanyRedesign.png";
import kellyRedesign from "../../images/subteam-icons/webteam-icons/webteam-assets/kellyRedesign.png";
import webMockups from "../../images/experiences/web.png";

const team = {
    title: "Web Team",
    description: [
        "Our team develops this website that showcases our research and our projects building towards utilizing empathy in technology. We are split into two teams: Frontend and Backend. We design in Figma and implement using GatsbyJS, GraphQL, and Drupal.",
        "The frontend team focuses on creating responsive, accessible, and engaging user interfaces that bring our research to life, while the backend team builds the systems that power our content management and data delivery.",
    ],
    // Work images are local for now; move them to Drupal once they are uploaded there.
    work: [
        { image: redesignTemplate, alt: "Redesign of the general template for subteam pages" },
        { image: mishaRedesign, alt: "Redesign of the interviews page by Misha" },
        { image: tiffanyRedesign, alt: "Redesign of the landing page by Tiffany" },
        { image: kellyRedesign, alt: "Redesign of the web team subteam page by Kelly" },
        { image: webMockups, alt: "Web Team page mockups" },
    ],
};

export default function WebTeamPage({ data }) {
    const photo = getDrupalPhoto(data?.teamPhoto);
    return <TeamDetail team={{ ...team, photo: photo.src, photoAlt: photo.alt }} />;
}

// Team photo comes from the "Web Team Photo" HG Image node in Drupal.
export const query = graphql`
    query WebTeamPageQuery {
        teamPhoto: nodeHgImage(title: { eq: "Web Team Photo" }) {
            title
            field_hg_images {
                alt
            }
            relationships {
                field_hg_images {
                    uri {
                        url
                    }
                }
            }
        }
    }
`;

export const Head = () => (
    <>
        <title>Web Team | Empathy Bytes</title>
        <meta name="description" content="Learn about the Empathy Bytes Web Team, who design and build this website with Figma, GatsbyJS, GraphQL, and Drupal." />
    </>
);
