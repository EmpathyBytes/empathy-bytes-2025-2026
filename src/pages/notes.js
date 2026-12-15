import React, { useEffect, useMemo, useRef, useState } from "react";
import { graphql } from "gatsby";
import NewNavbar from "../components/new_navbar";
import NewFooter from "../components/new_footer";
import "../styles/notes.css";

/**
 * Handwritten Notes — Stories from Stingers
 *
 * Displays handwritten student experiences organized by semester.
 * Includes a scrolling image banner, randomized note selection,
 * and an enlarged view of individual notes.
 *
 * Both archives use published Drupal Handwritten Page Items (allNodeHa).
 * Name entries Handwritten_#_S26 or Handwritten_#_F26 and attach the scan
 * and its alternative text to field_note. Keep the semester code as a
 * separate token so legacy titles such as F26_2 are also recognized.
 *
 * For another semester, add its code and label to SEMESTERS in display order.
 */

const DRUPAL_URL = "https://empathybytes.library.gatech.edu";
const SEMESTERS = { F26: "Fall 2026", S26: "Spring 2026" };
const TERMS = Object.values(SEMESTERS);

// Keep the mockup order and append the three remaining Spring scans.
const springScans = [
  35, 20, 25, 23, 29, 27, 15, 21, 38, 33,
  17, 24, 3, 22, 28, 6, 2, 18, 40, 7,
  12, 4, 36, 19, 11, 13, 16, 1, 5, 10,
  31, 14, 8, 9, 32, 34, 26, 30, 37, 39,
];

function readNotes(entries) {
  const notes = [];
  for (const entry of entries) {
    const code = entry.title.toUpperCase().split("_").find(token =>
      Object.prototype.hasOwnProperty.call(SEMESTERS, token)
    );
    const file = entry.relationships?.field_note;
    const path = file?.uri?.url;
    if (!code || !path) continue;

    // Fall titles can repeat a number. Use the filename for the scan ID.
    const scan = Number(file.filename.match(/\d+/)?.[0] ?? Number.MAX_SAFE_INTEGER);
    const position = code === "S26" ? springScans.indexOf(scan) : -1;
    notes.push({
      id: entry.id,
      term: SEMESTERS[code],
      order: position >= 0 ? position : springScans.length + scan,
      url: new URL(path, DRUPAL_URL).href,
      alt: entry.field_note?.alt?.trim() || entry.title,
    });
  }
  return notes.sort((a, b) =>
    TERMS.indexOf(a.term) - TERMS.indexOf(b.term) || a.order - b.order
  );
}

export default function NotesPage({ data }) {
  const entries = data.allNodeHa.nodes;
  const notes = useMemo(() => readNotes(entries), [entries]);
  // Keep the first render identical on the server and client. Randomize after mount.
  const [heroNotes, setHeroNotes] = useState(() => notes.slice(0, 12));
  const [selected, setSelected] = useState(null);
  const [paused, setPaused] = useState(false);
  const dialogRef = useRef(null);
  const openerRef = useRef(null);

  useEffect(() => {
    // Remove each pick from the copy to avoid repeats without changing archive order.
    const pool = [...notes];
    const sample = [];
    while (sample.length < 12 && pool.length) {
      const [note] = pool.splice(Math.floor(Math.random() * pool.length), 1);
      sample.push(note);
    }
    setHeroNotes(sample);
  }, [notes]);

  useEffect(() => {
    if (selected && !dialogRef.current.open) dialogRef.current.showModal();
  }, [selected]);

  function openNote(note, opener) {
    // Remember the original button so focus returns there even after switching notes.
    if (opener) openerRef.current = opener;
    setSelected(note);
  }

  function showRandomNote(opener) {
    const choices = notes.length > 1 ? notes.filter((note) => note.id !== selected?.id) : notes;
    if (choices.length) openNote(choices[Math.floor(Math.random() * choices.length)], opener);
  }

  function closeNote() {
    setSelected(null);
    openerRef.current?.focus();
  }

  return (
    <div className="notes-layout">
      <NewNavbar />
      <main className="notes-page">
        <section className="notes-hero">
          {heroNotes.length > 0 && (
            <div className="notes-hero-grid" aria-hidden="true" data-paused={paused}>
              {/* A second copy fills the banner as the first strip scrolls out of view. */}
              {[0, 1].map((copy) => (
                <div className="notes-hero-strip" key={copy}>
                  {heroNotes.map((note) => <img key={note.id} src={note.url} alt="" />)}
                </div>
              ))}
            </div>
          )}
          <h1 className="notes-title">
            <span>Stories from</span>
            <strong>Stingers</strong>
          </h1>
          {heroNotes.length > 0 && (
            <button type="button" className="notes-pause" onClick={() => setPaused(!paused)}>
              {paused ? "Play notes" : "Pause notes"}
            </button>
          )}
        </section>

        {notes.length > 0 && (
          <div className="notes-actions">
            <button type="button" className="notes-button" onClick={(event) => showRandomNote(event.currentTarget)}>
              Random note
            </button>
          </div>
        )}

        {TERMS.map((term, index) => {
          const archive = notes.filter((note) => note.term === term);
          return (
            <section key={term} className="notes-archive" aria-labelledby={`notes-archive-${index}`}>
              <h2 id={`notes-archive-${index}`}>{term} Archives</h2>
              {archive.length ? (
                <ul className="notes-grid">
                  {archive.map((note) => (
                    <li key={note.id}>
                      <button type="button" aria-label={`Zoom in: ${note.alt}`} onClick={(event) => openNote(note, event.currentTarget)}>
                        <img src={note.url} alt={note.alt} loading="lazy" decoding="async" />
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="notes-empty">The {term} notes are coming soon.</p>
              )}
            </section>
          );
        })}

        <dialog ref={dialogRef} className="notes-dialog" aria-label="Handwritten note" onClose={closeNote}>
          {selected && (
            <>
              <div className="notes-dialog-actions">
                <button type="button" className="notes-button" onClick={() => showRandomNote()}>Random note</button>
                <form method="dialog">
                  <button type="submit" className="notes-button">Close</button>
                </form>
              </div>
              <figure>
                <img src={selected.url} alt={selected.alt} />
                <figcaption aria-live="polite">
                  <span>Date: {selected.date || "Unrecorded"}</span>
                  <span>Location: {selected.location || "Unrecorded"}</span>
                </figcaption>
              </figure>
            </>
          )}
        </dialog>
      </main>
      <NewFooter />
    </div>
  );
}

export const query = graphql`
  query LogbookNotesImages {
    allNodeHa(filter: { status: { eq: true } }) {
      nodes {
        id
        title
        field_note {
          alt
        }
        relationships {
          field_note {
            filename
            uri {
              url
            }
          }
        }
      }
    }
  }
`;

export const Head = () => <title>Stories from Stingers | Empathy Bytes</title>;
