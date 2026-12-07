import React from "react";
import { Link } from "gatsby";
import "../styles/newInterviewCard.css";

const MONTHS = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
];

// "2020-11-28" -> "November 28, 2020" (parsed by hand so the day never shifts by time zone)
const formatDate = (value) => {
    const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(value || "");
    if (!match) return value || "";
    const [, year, month, day] = match;
    return `${MONTHS[Number(month) - 1]} ${Number(day)}, ${year}`;
};

/**
 * A clickable card for one interview, styled to match ProjectCard on the
 * redesigned Projects page. Used on the interview folder pages
 * (src/templates/new_collection.js).
 *
 * @param {Object} props
 * @param {string} props.title - Interview title.
 * @param {string} props.link - Gatsby path to the interview page.
 * @param {string} [props.image] - Image URL. Without one, a placeholder block is shown.
 * @param {string} [props.author] - Interviewer name.
 * @param {string} [props.date] - Date as YYYY-MM-DD.
 * @param {string} [props.blurb] - Short description.
 */
export default function NewInterviewCard({ title, link, image, author, date, blurb }) {
    const meta = [author, formatDate(date)].filter(Boolean).join(" · ");

    return (
        <Link to={link} className="interview-card">
            <div className="interview-card-image">
                {image ? (
                    <img src={image} alt="" loading="lazy" decoding="async" />
                ) : (
                    <div className="interview-card-image-placeholder" aria-hidden="true" />
                )}
            </div>
            <div className="interview-card-body">
                <h3 className="interview-card-title">{title}</h3>
                {meta && <p className="interview-card-meta">{meta}</p>}
                {blurb && <p className="interview-card-blurb">{blurb}</p>}
            </div>
        </Link>
    );
}
