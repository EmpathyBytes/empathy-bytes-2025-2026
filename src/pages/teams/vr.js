import React from "react";
import { graphql } from "gatsby";
import TeamDetail, { getDrupalPhoto } from "../../components/TeamDetail";
import vrMuseum from "../../images/experiences/EmergingTechTeamBanner.png";
import vrModel from "../../images/experiences/emergingtech.png";

const team = {
    title: "VR Team (Emerging Tech)",
    description: [
        "Our team develops Virtual and Augmented Reality experiences with the goal of fostering empathy and understanding. Through the use of 3D technologies, we aim to preserve communities and their artifacts, giving others the chance to see and learn more about them.",
        "Empathy Bytes is developing a Virtual Reality Museum where anyone can experience and learn about artifacts in the Georgia Tech Archives. Our team is able to digitally preserve items such as an official 1996 Atlanta Olympics Torch, Buzz’s Converses from 1988, and a 1937 rat cap through the use of photogrammetry and hand-modeling techniques. We hope this VR experience allows the Georgia Tech community to strengthen its connection to the school’s past and safely preserve these memories.",
    ],
    // Work images are local for now; move them to Drupal once they are uploaded there.
    work: [
        { image: vrMuseum, alt: "VR museum gallery with archived Georgia Tech artifacts" },
        { image: vrModel, alt: "3D model of the VR museum layout" },
    ],
    videos: [
        { id: "yJHL_D9JobI", title: "VR Team – Spring 2023 Progress" },
    ],
};

export default function VrTeamPage({ data }) {
    const photo = getDrupalPhoto(data?.teamPhoto);
    return <TeamDetail team={{ ...team, photo: photo.src, photoAlt: photo.alt }} />;
}

// Team photo comes from the "VR Team Photo" HG Image node in Drupal.
export const query = graphql`
    query VRTeamPageQuery {
        teamPhoto: nodeHgImage(title: { eq: "VR Team Photo" }) {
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
        <title>VR Team | Empathy Bytes</title>
        <meta name="description" content="Learn about the Empathy Bytes VR (Emerging Tech) Team and their Virtual Reality museum of Georgia Tech artifacts." />
    </>
);
