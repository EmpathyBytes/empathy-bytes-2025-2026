import React from "react";
import { graphql, Link } from "gatsby";
import NewNavbar from "../components/new_navbar";
import NewFooter from "../components/new_footer";
import PageHeader from "../components/pageHeader";
import NewInterviewCard from "../components/NewInterviewCard";
import "../styles/new_navstyles.css";
import "../styles/all.css";
import "../styles/new_details.css";
import "../styles/new_projects.css";

const DRUPAL_BASE_URL = "https://empathybytes.library.gatech.edu";

/**
 * Redesigned interview folder page: one collection (e.g. Makerspaces) and
 * all of its interviews. Pages are created in gatsby-node.js at
 * /new_projects/<collection alias> and linked from the Interviews tab of
 * src/pages/new_projects.js. Each card opens the redesigned interview page
 * (src/templates/new_article.js).
 */
export default function NewCollectionPage({ data }) {
    const collection = data?.collection;
    const interviews =
        data?.interviews?.relationships?.node__article?.filter(Boolean) ?? [];
    const summary = collection?.body?.[0]?.summary || collection?.body?.summary;

    return (
        <>
            <NewNavbar />

            <div className="team-header">
                <Link to="/new_projects/?category=interviews" className="back-link">
                    ← Back to Projects
                </Link>

                <PageHeader title={collection?.title || "Interviews"} subtitle={summary} />
            </div>

            <main className="new-projects-page">
                {interviews.length > 0 ? (
                    <div className="new-projects-grid">
                        {interviews.map((interview) => {
                            const imagePath = interview?.relationships?.field_image?.uri?.url;
                            return (
                                <NewInterviewCard
                                    key={interview.id}
                                    title={interview.title}
                                    link={
                                        "/new_projects" +
                                        (collection?.path?.alias || "") +
                                        (interview?.path?.alias || "")
                                    }
                                    image={imagePath ? DRUPAL_BASE_URL + imagePath : undefined}
                                    author={interview.field_author}
                                    date={interview.field_hg_dateline}
                                    blurb={interview.field_blurb}
                                />
                            );
                        })}
                    </div>
                ) : (
                    <p className="new-projects-empty">No interviews in this collection yet.</p>
                )}
            </main>

            <NewFooter />
        </>
    );
}

export const query = graphql`
    query NewCollectionQuery($CollectionTitle: String!) {
        collection: nodeCollection(title: { eq: $CollectionTitle }) {
            id
            title
            body {
                summary
            }
            path {
                alias
            }
        }
        interviews: taxonomyTermTags(name: { eq: $CollectionTitle }) {
            relationships {
                node__article {
                    id
                    title
                    field_author
                    field_hg_dateline
                    field_blurb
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
    }
`;

export const Head = ({ data }) => (
    <title>{data?.collection?.title || "Interviews"} | Empathy Bytes</title>
);
