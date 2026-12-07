import React, { useState } from "react";
import { graphql, Link } from "gatsby";
import NewNavbar from "../components/new_navbar";
import NewFooter from "../components/new_footer";
import PageHeader from "../components/pageHeader";
import "../styles/new_navstyles.css";
import "../styles/all.css";
import "../styles/colors.css";
import "../styles/page-header.css";
import "../styles/new_details.css";
import "../styles/new_article.css";

const DRUPAL_BASE_URL = "https://empathybytes.library.gatech.edu";

const MONTHS = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
];

// "2023-04-24" -> "April 24, 2023"
const formatDate = (value) => {
    const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(value || "");
    if (!match) return "";
    const [, year, month, day] = match;
    return `${MONTHS[Number(month) - 1]} ${Number(day)}, ${year}`;
};

// Drupal returns some text fields as a list; take the first entry
const firstProcessed = (field) =>
    (Array.isArray(field) ? field[0] : field)?.processed || "";

// Drupal fills empty transcripts with "No transcript available."
const hasTranscript = (html) => {
    const text = html.replace(/<[^>]*>/g, "").trim();
    return text.length > 0 && !/^no transcript/i.test(text);
};

/**
 * Redesigned interview page: title, author, the recording (video, or photo
 * with audio), and the description on the right. Pages are created in
 * gatsby-node.js at /new_projects/<collection alias>/<interview alias> and
 * linked from the interview cards on src/templates/new_collection.js.
 */
export default function NewArticlePage({ data, pageContext }) {
    const post = data.nodeArticle;
    const [showTranscript, setShowTranscript] = useState(false);

    const description = firstProcessed(post.body) || post.field_blurb || "";
    const transcript = firstProcessed(post.field_transcript);
    const imageUrl = post.relationships?.field_image?.url;
    const audioPath = post.relationships?.field_audio?.path?.alias;
    const byline = [post.field_author && `By ${post.field_author}`, formatDate(post.field_hg_dateline)]
        .filter(Boolean)
        .join(" · ");

    const backLink = pageContext?.CollectionPath
        ? "/new_projects" + pageContext.CollectionPath
        : "/new_projects/?category=interviews";

    return (
        <>
            <NewNavbar />

            <div className="team-header">
                <Link to={backLink} className="back-link">
                    ← Back to {pageContext?.CollectionTitle || "Projects"}
                </Link>

                <PageHeader title={post.title} subtitle={byline} />
            </div>

            <main className="new-article-page">
                <div className="new-article-layout">
                    <div className="new-article-media">
                        {post.field_video_url ? (
                            <div className="new-article-video">
                                <iframe
                                    src={post.field_video_url}
                                    title={post.title}
                                    frameBorder="0"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                    allowFullScreen
                                />
                            </div>
                        ) : (
                            <>
                                {imageUrl && (
                                    <img className="new-article-image" src={imageUrl} alt="" />
                                )}
                                {audioPath && (
                                    <audio
                                        className="new-article-audio"
                                        src={DRUPAL_BASE_URL + audioPath}
                                        controls
                                        aria-label={`Audio recording: ${post.title}`}
                                    />
                                )}
                            </>
                        )}

                        {hasTranscript(transcript) && (
                            <button
                                type="button"
                                className="new-article-button"
                                aria-expanded={showTranscript}
                                aria-controls="new-article-transcript"
                                onClick={() => setShowTranscript(!showTranscript)}
                            >
                                {showTranscript ? "Hide Transcript" : "View Transcript"}
                            </button>
                        )}
                    </div>

                    <aside className="new-article-description" aria-labelledby="new-article-description-title">
                        <h2 id="new-article-description-title">About this interview</h2>
                        <div dangerouslySetInnerHTML={{ __html: description }} />
                    </aside>
                </div>

                {showTranscript && (
                    <section
                        id="new-article-transcript"
                        className="new-article-transcript"
                        aria-label="Transcript"
                    >
                        <h2>Transcript</h2>
                        <div dangerouslySetInnerHTML={{ __html: transcript }} />
                    </section>
                )}
            </main>

            <NewFooter />
        </>
    );
}

export const query = graphql`
    query NewArticleQuery($ArticleId: String!) {
        nodeArticle(id: { eq: $ArticleId }) {
            id
            title
            field_author
            field_hg_dateline
            field_video_url
            field_blurb
            body {
                processed
            }
            field_transcript {
                processed
            }
            relationships {
                field_image {
                    url
                }
                field_audio {
                    path {
                        alias
                    }
                }
            }
        }
    }
`;

export const Head = ({ data }) => (
    <title>{data?.nodeArticle?.title || "Interview"} | Empathy Bytes</title>
);
