import React from "react";
import { graphql } from "gatsby";
import TeamDetail, { getDrupalPhoto } from "../../components/TeamDetail";

const team = {
    title: "Media Team",
    description: [
        "The Media Team strives to explore new communities, document the work of all of our sub-teams, and promote our VIP in new and creative ways.",
        "When exploring communities we often interview several members to find a clear view of what makes their community special. We also search for different artifacts that we can pass on to our different sub-teams so that they can discover new ways to preserve them in an engaging way.",
    ],
    videos: [
        { id: "caa4VsEymFU", title: "Behind the Scenes Interviews" },
        { id: "6_1n8RMNrjM", title: "Media Team – Spring 2023 Progress" },
    ],
};

export default function MediaTeamPage({ data }) {
    const photo = getDrupalPhoto(data?.teamPhoto);
    return <TeamDetail team={{ ...team, photo: photo.src, photoAlt: photo.alt }} />;
}

// Team photo comes from the "Media Team Photo" HG Image node in Drupal.
export const query = graphql`
    query MediaTeamPageQuery {
        teamPhoto: nodeHgImage(title: { eq: "Media Team Photo" }) {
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
        <title>Media Team | Empathy Bytes</title>
        <meta name="description" content="Learn about the Empathy Bytes Media Team, who interview communities, document our sub-teams, and promote the VIP." />
    </>
);
