import React from "react";
import { graphql } from "gatsby";
import TeamDetail, { getDrupalPhoto } from "../../components/TeamDetail";
import appScreens from "../../images/experiences/app.png";
import appMockUp from "../../images/experiences/appMockUp.png";

const team = {
    title: "App Team",
    description: [
        "Our team is developing a mobile application compatible with iOS devices using Swift and Xcode to showcase our research and interactions with communities. We aim to explore multimedia and Mixed Reality technologies as tools to cultivate empathy within users.",
        "The Empathy Bytes mobile application acts as a portal showcasing our research on communities within Georgia Tech through interactive content such as interviews, AR experiences, and multimedia elements.",
    ],
    // Work images are local for now; move them to Drupal once they are uploaded there.
    work: [
        { image: appScreens, alt: "Empathy Bytes app home, collections, and teams screens" },
        { image: appMockUp, alt: "Mockup of the Empathy Bytes iOS app interface" },
    ],
    videos: [
        { id: "zYQYxpvwx8U", title: "App Team Demo – Spring 2023 (Archived)" },
    ],
};

export default function AppTeamPage({ data }) {
    const photo = getDrupalPhoto(data?.teamPhoto);
    return <TeamDetail team={{ ...team, photo: photo.src, photoAlt: photo.alt }} />;
}

// Team photo comes from the "App Team Photo" HG Image node in Drupal.
export const query = graphql`
    query AppTeamPageQuery {
        teamPhoto: nodeHgImage(title: { eq: "App Team Photo" }) {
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
        <title>App Team | Empathy Bytes</title>
        <meta name="description" content="Learn about the Empathy Bytes App Team and their development of an iOS application using multimedia and Mixed Reality to promote empathy." />
    </>
);
