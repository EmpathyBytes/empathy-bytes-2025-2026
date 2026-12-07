import React, { useState, useEffect, useMemo } from "react";
import { Link } from "gatsby";
import {
  FaSearch,
  FaTimes,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";
import NewNavbar from "../components/new_navbar";
import NewFooter from "../components/new_footer";
import "../styles/all.css";
import "../styles/memoirs.css";

const WRITE_MEMOIR_URL = "";

const INITIAL_VISIBLE_COUNT = 9;

const MEMOIRS_DATA = [
  {
    id: 1,
    featured: true,
    sixWords: "A friendship breakup trainwreck in motion.",
    author: "Anonymous",
    story:
      "A splintering event occurred between my friend of 15+ years and I. It feels like I'm just watching us split apart from a school away.",
  },
  {
    id: 2,
    featured: true,
    sixWords: 'A life spent chasing just "enough"',
    author: "Anonymous",
    story:
      "Every milestone turns into the starting line for the next one. Learning to pause and appreciate where I already am is still a work in progress.",
  },
  {
    id: 3,
    featured: true,
    sixWords: "With certainty, I will run again.",
    author: "Anonymous",
    story:
      "I am a long distance runner who has been riddled with a chain of related sports injuries for over a year. Though I attend physical therapy, everyday is a struggle to distract myself from my incompleteness and the uncertainty that clouds the future.\n\nI believe that, when I was put on this earth, I was given the optimal shape to run and see everything the world has to offer. Without this purpose- without running- I have become the very personification of its absence. It's the only thing I can, and will, think about until the time comes where I can run again.",
  },
  {
    id: 4,
    featured: false,
    sixWords: "At End Of Day Over",
    author: "Deborah",
    story:
      "No matter how heavy a day feels in the middle of it, sunset always arrives and gives you permission to start fresh tomorrow.",
  },
  {
    id: 5,
    featured: false,
    sixWords: "Hello mom! Miss ya, call brother",
    author: "Leo",
    story:
      "A quick voicemail from across the country that somehow holds all the warmth of home in six short words.",
  },
  {
    id: 6,
    featured: false,
    sixWords: "friends, adventure, sleep, fun, work, family",
    author: "Anonymous",
    story:
      "The six things I am constantly juggling every semester—rarely in balance, always worth the effort.",
  },
  {
    id: 7,
    featured: false,
    sixWords: "Oof, Fs in chat for bro",
    author: "Anonymous",
    story:
      "Sometimes humor with your friends is the fastest way to survive a brutal exam week.",
  },
  {
    id: 8,
    featured: false,
    sixWords: "Deans Office: Best Place Literally Ever",
    author: "Anonymous",
    story:
      "Walked in stressed out of my mind and walked out with a plan, a mentor, and genuine support.",
  },
  {
    id: 9,
    featured: false,
    sixWords: "All nighter group project, feels bad",
    author: "Caleb Copley",
    story:
      "4 AM in the library with lukewarm coffee, half-working slides, and teammates who somehow still make you laugh.",
  },
  {
    id: 10,
    featured: false,
    sixWords: "Small steps still climb tall mountains.",
    author: "Anonymous",
    story:
      "A reminder from my first year at Tech that steady progress beats waiting to feel completely ready.",
  },
  {
    id: 11,
    featured: false,
    sixWords: "Coffee gone cold, code finally compiles.",
    author: "Anonymous",
    story:
      "Three hours of debugging a single off-by-one error, followed by the quietest victory lap in the lab.",
  },
  {
    id: 12,
    featured: false,
    sixWords: "Strangers on Monday, family by May.",
    author: "Anonymous",
    story:
      "Showing up to a new campus club alone was terrifying, and it ended up giving me my favorite people in Atlanta.",
  },
];

export default function MemoirsPage() {
  const featuredMemoirs = useMemo(() => {
    const flagged = MEMOIRS_DATA.filter((item) => item.featured);
    return flagged.length > 0 ? flagged : MEMOIRS_DATA.slice(0, 3);
  }, []);

  const [activeFeatureIdx, setActiveFeatureIdx] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [selectedMemoir, setSelectedMemoir] = useState(null);

  const prevFeatureIdx =
    (activeFeatureIdx - 1 + featuredMemoirs.length) % featuredMemoirs.length;
  const nextFeatureIdx = (activeFeatureIdx + 1) % featuredMemoirs.length;

  const filteredMemoirs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return MEMOIRS_DATA;
    return MEMOIRS_DATA.filter(
      (item) =>
        item.sixWords.toLowerCase().includes(q) ||
        item.author.toLowerCase().includes(q) ||
        item.story.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const visibleMemoirs = showAll
    ? filteredMemoirs
    : filteredMemoirs.slice(0, INITIAL_VISIBLE_COUNT);

  const hasMoreMemoirs = filteredMemoirs.length > visibleMemoirs.length;

  useEffect(() => {
    if (!selectedMemoir) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedMemoir(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedMemoir]);

  const handleViewAll = () => {
    setSearchQuery("");
    setSearchOpen(false);
    setShowAll(true);
  };

  const handleWriteMemoir = () => {
    if (WRITE_MEMOIR_URL) {
      window.open(WRITE_MEMOIR_URL, "_blank", "noopener,noreferrer");
    }
  };

  const currentFeature = featuredMemoirs[activeFeatureIdx];
  const prevFeature = featuredMemoirs[prevFeatureIdx];
  const nextFeature = featuredMemoirs[nextFeatureIdx];

  return (
    <>
      <NewNavbar />
      <div className="memoirs-page">
        <section className="memoirs-header memoirs-container">
          <Link to="/new_projects/?category=media" className="memoirs-back-link">
            <span aria-hidden="true">←</span> Back to Projects
          </Link>
          <h1 className="memoirs-page-title">Six-Word Memoirs</h1>
        </section>

        <section className="memoirs-feature-section" aria-label="Daily Feature">
          <div className="memoirs-container">
            <h2 className="memoirs-section-heading">Daily Feature</h2>
          </div>

          <div className="memoirs-carousel-viewport">
            <div className="memoirs-carousel-track">
              {featuredMemoirs.length > 1 && (
                <button
                  type="button"
                  className="memoirs-feature-card memoirs-feature-card--peek"
                  onClick={() => setActiveFeatureIdx(prevFeatureIdx)}
                  aria-label="View previous featured memoir"
                >
                  <div className="memoirs-feature-card__left">
                    <p className="memoirs-feature-card__quote">
                      “{prevFeature.sixWords}”
                    </p>
                    <span className="memoirs-feature-card__author">
                      From {prevFeature.author}
                    </span>
                  </div>
                  <div className="memoirs-feature-card__right">
                    <p className="memoirs-feature-card__story">
                      {prevFeature.story}
                    </p>
                  </div>
                </button>
              )}

              <article className="memoirs-feature-card memoirs-feature-card--active">
                <div className="memoirs-feature-card__left">
                  <p className="memoirs-feature-card__quote">
                    “{currentFeature.sixWords}”
                  </p>
                  <span className="memoirs-feature-card__author">
                    From {currentFeature.author}
                  </span>
                </div>
                <div className="memoirs-feature-card__right">
                  {currentFeature.story.split("\n\n").map((paragraph, idx) => (
                    <p key={idx} className="memoirs-feature-card__story">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </article>

              {featuredMemoirs.length > 1 && (
                <button
                  type="button"
                  className="memoirs-feature-card memoirs-feature-card--peek"
                  onClick={() => setActiveFeatureIdx(nextFeatureIdx)}
                  aria-label="View next featured memoir"
                >
                  <div className="memoirs-feature-card__left">
                    <p className="memoirs-feature-card__quote">
                      “{nextFeature.sixWords}”
                    </p>
                    <span className="memoirs-feature-card__author">
                      From {nextFeature.author}
                    </span>
                  </div>
                  <div className="memoirs-feature-card__right">
                    <p className="memoirs-feature-card__story">
                      {nextFeature.story}
                    </p>
                  </div>
                </button>
              )}
            </div>

            {featuredMemoirs.length > 1 && (
              <div className="memoirs-carousel-controls">
                <button
                  type="button"
                  className="memoirs-carousel-arrow"
                  onClick={() => setActiveFeatureIdx(prevFeatureIdx)}
                  aria-label="Previous featured memoir"
                >
                  <FaChevronLeft aria-hidden="true" />
                </button>
                <div className="memoirs-carousel-dots" role="tablist">
                  {featuredMemoirs.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeFeatureIdx}
                      aria-label={`Show featured memoir ${idx + 1}`}
                      className={`memoirs-carousel-dot ${
                        idx === activeFeatureIdx
                          ? "memoirs-carousel-dot--active"
                          : ""
                      }`}
                      onClick={() => setActiveFeatureIdx(idx)}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  className="memoirs-carousel-arrow"
                  onClick={() => setActiveFeatureIdx(nextFeatureIdx)}
                  aria-label="Next featured memoir"
                >
                  <FaChevronRight aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Submission CTA Banner */}
        <section className="memoirs-cta-banner">
          <div className="memoirs-container memoirs-cta-banner__inner">
            <h2 className="memoirs-cta-banner__title">
              Got 6 Words? Tell Us Your Story!
            </h2>
            <button
              type="button"
              className="memoirs-cta-button"
              onClick={handleWriteMemoir}
            >
              Write a Memoir
            </button>
          </div>
        </section>

        <section
          className="memoirs-gallery-section memoirs-container"
          aria-label="Story Gallery"
        >
          <div className="memoirs-gallery-header">
            <h2 className="memoirs-section-heading">Story Gallery</h2>

            <div className="memoirs-gallery-actions">
              <button
                type="button"
                className="memoirs-pill-btn"
                onClick={handleViewAll}
              >
                View All Memoirs
              </button>

              {searchOpen ? (
                <div className="memoirs-search-pill">
                  <input
                    type="text"
                    className="memoirs-search-input"
                    placeholder="Search memoirs..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    aria-label="Search memoirs"
                    autoFocus
                  />
                  <button
                    type="button"
                    className="memoirs-search-clear"
                    onClick={() => {
                      setSearchQuery("");
                      setSearchOpen(false);
                    }}
                    aria-label="Close search"
                  >
                    <FaTimes aria-hidden="true" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  className="memoirs-pill-btn"
                  onClick={() => setSearchOpen(true)}
                >
                  <span>Search</span>
                  <FaSearch aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {visibleMemoirs.length > 0 ? (
            <div className="memoirs-grid">
              {visibleMemoirs.map((memoir) => (
                <button
                  key={memoir.id}
                  type="button"
                  className="memoirs-card"
                  onClick={() => setSelectedMemoir(memoir)}
                >
                  <p className="memoirs-card__quote">“{memoir.sixWords}”</p>
                  <span className="memoirs-card__author">
                    From {memoir.author}
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <p className="memoirs-empty-state">
              No memoirs matched “{searchQuery}”.
            </p>
          )}

          {hasMoreMemoirs && (
            <div className="memoirs-gallery-footer">
              <button
                type="button"
                className="memoirs-pill-btn"
                onClick={() => setShowAll(true)}
              >
                See More <span aria-hidden="true">→</span>
              </button>
            </div>
          )}
        </section>
      </div>

      {selectedMemoir && (
        <div
          className="memoirs-modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="memoir-modal-title"
          onClick={() => setSelectedMemoir(null)}
        >
          <div
            className="memoirs-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="memoirs-modal-close"
              onClick={() => setSelectedMemoir(null)}
              aria-label="Close memoir"
            >
              <FaTimes aria-hidden="true" />
            </button>

            <div className="memoirs-modal-card__left">
              <h3 id="memoir-modal-title" className="memoirs-modal-card__quote">
                “{selectedMemoir.sixWords}”
              </h3>
              <span className="memoirs-modal-card__author">
                From {selectedMemoir.author}
              </span>
            </div>

            <div className="memoirs-modal-card__right">
              <div className="memoirs-modal-card__scroll">
                {selectedMemoir.story.split("\n\n").map((paragraph, idx) => (
                  <p key={idx} className="memoirs-modal-card__story">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
      <NewFooter />
    </>
  );
}

export const Head = () => (
  <>
    <link
      rel="icon"
      type="image/png"
      href="https://educast.library.gatech.edu/static/empbytes-8c9db7ee75f110e619f7d85cb8b170c5.jpg"
    />
    <title>Six-Word Memoirs | Empathy Bytes</title>
    <meta
      name="description"
      content="Explore Six-Word Memoirs from the Georgia Tech community with Empathy Bytes VIP."
    />
  </>
);