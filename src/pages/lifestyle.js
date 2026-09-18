import * as React from "react"
import { useState } from "react"
import { graphql } from "gatsby"
import Layout from "../components/layout"
import "../styles/homepage.css"
import "../styles/all.css"
import "../styles/lifestyle.css"

import useMediaQuery from '@mui/material/useMediaQuery'

// ─── Static config ─────────────────────────────────────────────────────────
// Filter pills. If you'd rather drive these from a Drupal taxonomy
// (e.g. a "Carry Category" vocabulary) instead of hardcoding them, query
// `allTaxonomyTermCarryCategory` the same way `submissions` is queried below
// and map `.name` into this array.
const CATEGORIES = [
  "Design & Creative",
  "Engineering & Tech",
  "Student Athletes",
  "Commuters",
  "Minimalists vs Over-packers",
]

// Used only as a dev-time fallback so the grid still renders something
// sensible if this page is previewed without a GraphQL data prop (e.g. in
// Storybook, or before any Drupal content exists yet). Once real
// submissions exist in Drupal, `data.submissions.nodes` takes over and this
// is never used.
const PLACEHOLDER_SUBMISSIONS = []

// Placeholder data for the accordion **change to real data when available**
// (kept static for now — see note above AccordionItem if you want to wire
// this up to Drupal the same way the grid is wired up below)
const ACCORDIONS = [
  {
    q: "Most common items across campus",
    items: [
      { label: "Laptop" },
      { label: "Buzzcard" },
      { label: "Keys" },
      { label: "iPad" },
      { label: "Pens/Pencils" }
    ]
  },
  {
    q: "What designers carry vs engineers",
    items: [
      { label: "Sketchbook" },
      { label: "Stylus" },
      { label: "Pantone" },
      { label: "Calculator" },
      { label: "Lab Notebook" }
    ]
  },
  {
    q: "Top 5 unexpected items",
    items: [
      { label: "Kitchen Knife" },
      { label: "Stress Ball" },
      { label: "Spare Socks" },
      { label: "Dictionary" },
      { label: "Succulent" }
    ]
  },
]

// ─── Drupal → component data mapping ───────────────────────────────────────
// This is the piece a backend/Drupal dev will touch most. It takes one raw
// GraphQL node (shaped by whatever content type + field machine names you
// set up in Drupal) and normalizes it into the flat shape the rest of this
// component already expects (name, major, year, items, etc).
//
// Swap the `node.field_field_...` paths below to match your real Drupal
// field machine names — these are just sensible guesses following the same
// `field_field_x` convention used in the Olympics timeline page.

// Pulls one or more images off a submission node's relationships, mirroring
// the `getEventImage` helper in the Olympics timeline page. Handles Drupal
// returning either a single media reference or an array of them.
const getSubmissionImages = (relationships) => {
  const rawImages = relationships?.field_field_submission_images

  if (!rawImages) {
    return []
  }

  const images = Array.isArray(rawImages) ? rawImages : [rawImages]

  return images
    .map((img) => ({
      src: img?.relationships?.field_media_hg_image?.url || "",
      alt: img?.field_media_hg_image?.alt || img?.name || "",
    }))
    .filter((img) => img.src)
}

const mapSubmissionNode = (node) => ({
  id: node?.id,
  name: node?.field_field_name?.value || node?.title || "",
  major: node?.field_field_major?.value || "",
  year: node?.field_field_year?.value || "",
  items: node?.field_field_items?.value || "",
  cantLeaveWithout: node?.field_field_cant_leave_without?.value || "",
  unexpected: node?.field_field_unexpected_item?.value || "",
  why: node?.field_field_why_carry?.value || "",
  // Taxonomy reference so submissions can be filtered by the CATEGORIES
  // pills above. Point this at whatever field references your category
  // vocabulary; `.name` assumes a standard taxonomy term reference.
  category: node?.relationships?.field_field_category?.name || null,
  images: getSubmissionImages(node?.relationships),
})

// ─── Accordion Item ───────────────────────────────────────────────────────────
function AccordionItem({ item, isLast }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={`ec-accordion-item${isLast ? " last" : ""}`}>
      <button className="ec-accordion-header" onClick={() => setOpen(!open)}>
        {item.q}
        <svg
          className={`ec-plus-icon${open ? " open" : ""}`}
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <line x1="12" y1="5" x2="12" y2="19" stroke="#1c3557" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="5" y1="12" x2="19" y2="12" stroke="#1c3557" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </button>
      {open && (
        <div className="ec-accordion-body">
          <div className="ec-sub-item-row">
            {item.items.map((sub, idx) => (
              <div key={idx} className="ec-sub-item-container">
                <span className="ec-sub-item-label">{sub.label}</span>
                <div className="ec-sub-item-placeholder"></div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

// ─── Modal Popup ─────────────────────────────────────────────────────────────
function ItemModal({ item, onClose }) {
  if (!item) return null;
  const heroImage = item.images?.[0];

  return (
    <div className="ec-modal-overlay" onClick={onClose}>
      <div className="ec-modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="ec-modal-close" onClick={onClose}>&times;</button>
        <div className="ec-modal-grid">
          <div className="ec-modal-image-box">
            {heroImage?.src ? (
              <img
                src={heroImage.src}
                alt={heroImage.alt || item.name}
                className="ec-modal-image"
              />
            ) : null}
          </div>
          <div className="ec-modal-info">
            <p><strong>Name:</strong> {item.name}</p>
            <p><strong>Major:</strong> {item.major}</p>
            <p><strong>Year:</strong> {item.year}</p>
            <div className="ec-modal-section">
              <strong>List of backpack items:</strong>
              <p>{item.items}</p>
            </div>
            <div className="ec-modal-detail-item">
              <strong>Why do you carry these items?</strong>
              <p>{item.why}</p>
            </div>
            <div className="ec-modal-detail-item">
            <strong>What's one item you can't leave without? Why?</strong>
            <p>{item.cantLeaveWithout}</p>
          </div>
          </div>
        </div>
        <div className="ec-modal-details">
          <div className="ec-modal-detail-item">
            <strong>What's the most unexpected thing in your bag?</strong>
            <p>{item.unexpected}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Main Page ────────────────────────────────────────────────────────────────
// `data` is injected by Gatsby from the page query at the bottom of this
// file. Once the Drupal content type + fields exist, `data.submissions.nodes`
// will contain the real entries and the grid/modal will populate itself —
// no changes needed above this point.
function EverydayCarryPage({ data }) {
  const [activeFilter, setActiveFilter] = useState("Design & Creative")
  const [dragOver, setDragOver] = useState(false)
  const [fileName, setFileName] = useState(null)
  const [selectedItem, setSelectedItem] = useState(null)

  const handleDrop = (e) => {
    e.preventDefault()
    setDragOver(false)
    if (e.dataTransfer.files[0]) setFileName(e.dataTransfer.files[0].name)
  }

  const rawNodes = data?.submissions?.nodes || []
  const submissions = rawNodes.length
    ? rawNodes.map(mapSubmissionNode)
    : PLACEHOLDER_SUBMISSIONS

  // Only filter once submissions actually carry a category from Drupal —
  // otherwise (e.g. no content yet, or category field not wired up) show
  // everything rather than an empty grid.
  const hasCategoryData = submissions.some((s) => s.category)
  const filteredSubmissions = hasCategoryData
    ? submissions.filter((s) => s.category === activeFilter)
    : submissions

  // Pad out to a full 12-cell grid with empty placeholder cells so the
  // layout stays intact while content is still being added in Drupal.
  const displayItems = [...filteredSubmissions, ...Array(12).fill(null)].slice(0, 12);

  return (
    <Layout>
      <ItemModal item={selectedItem} onClose={() => setSelectedItem(null)} />

      <div className="ec-hero">
        <div className="ec-hero-bg">
          <div className="ec-hero-placeholder-grid">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="ec-hero-placeholder-cell"></div>
            ))}
          </div>
        </div>
        <div className="ec-hero-overlay" />
        <div className="ec-hero-content">
          <h1 className="ec-hero-title">Everyday Carry</h1>
          <button className="ec-submit-btn" onClick={() => document.getElementById("submit-yours").scrollIntoView({ behavior: "smooth" })}>
            Submit Yours
          </button>
          <a href="#gallery" className="ec-explore-link">
            <span>Explore</span>
            <svg className="ec-explore-chevron" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9" /></svg>
          </a>
        </div>
      </div>

      <div className="ec-filter-bar" id="gallery">
        {CATEGORIES.map((cat) => (
          <button key={cat} className={`ec-filter-pill${activeFilter === cat ? " active" : ""}`} onClick={() => setActiveFilter(cat)}>
            {cat}
          </button>
        ))}
      </div>

      <div className="ec-grid-wrapper">
        <div className="ec-grid-section">
          <div className="ec-grid">
            {displayItems.map((item, i) => {
              const thumb = item?.images?.[0];
              return (
                <div
                  key={item?.id || i}
                  className="ec-grid-cell"
                  onClick={() => item?.name && setSelectedItem(item)}
                >
                  {thumb?.src ? (
                    <img
                      src={thumb.src}
                      alt={thumb.alt || item.name}
                      className="ec-grid-cell-image"
                    />
                  ) : null}
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <div className="ec-accordion-wrapper">
        <div className="ec-accordion-section">
          {ACCORDIONS.map((item, i) => (
            <AccordionItem key={i} item={item} isLast={i === ACCORDIONS.length - 1} />
          ))}
        </div>
      </div>

      <div className="ec-about-section">
        <h2 className="ec-about-title">About</h2>
        <p className="ec-about-body">Everyday Carry is a visual project documenting the items students at Georgia Tech carry in their backpacks each day.</p>
        <p className="ec-about-body">By bringing these items into view, the project highlights the diversity of work, interests, and lifestyles within our community.</p>
        <div className="ec-made-by">Made by <span className="ec-made-by-link">Empathy Bytes</span></div>
      </div>

      <div className="ec-submit-section" id="submit-yours">
        <h2 className="ec-submit-title">Submit Yours</h2>
        <p className="ec-submit-subtitle">Share what you carry to be part of the project.</p>
        <div className="ec-form-grid">
          <div className={`ec-upload-box ${dragOver ? 'drag-over' : ''}`} onDragOver={(e) => { e.preventDefault(); setDragOver(true); }} onDragLeave={() => setDragOver(false)} onDrop={handleDrop}>
            <svg className="ec-upload-icon" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" /></svg>
            <p>{fileName ? fileName : "Choose a file or drag and drop"}</p>
          </div>
          <div className="ec-field-group">
            <label className="ec-label">Name</label><input type="text" className="ec-input" />
            <label className="ec-label">Major *</label><input type="text" className="ec-input" required />
            <label className="ec-label">Year *</label><input type="text" className="ec-input" required />
          </div>
          <div className="ec-field-group ec-full-row">
            <label className="ec-label">List your backpack items *</label><textarea className="ec-textarea" required />
          </div>
          <div className="ec-check-row">
            <input type="checkbox" id="permission" required /><label htmlFor="permission">I give permission for my submission to be featured. *</label>
          </div>
        </div>
        <button className="ec-form-submit-btn">Submit</button>
      </div>
    </Layout>
  )
}

export default EverydayCarryPage

export const Head = () => (
  <>
    <title>Everyday Carry | Empathy Bytes</title>
  </>
)

// ─── GraphQL page query ─────────────────────────────────────────────────────
// This follows the exact pattern used in the Olympics timeline page:
// `allNode<ContentType>` with `relationships.<image_field>` resolving down
// to `field_media_hg_image.url` for the actual image src.
//
// TO WIRE THIS UP IN DRUPAL, a backend dev needs to:
//   1. Create a content type (e.g. "Everyday Carry Submission") and update
//      `allNodeEverydayCarrySubmission` below to match its machine name.
//   2. Add fields for name, major, year, items, why-carry, can't-leave-
//      without, and unexpected-item, and update the field_field_* names
//      below to match.
//   3. Add an image/media reference field (multi-value is fine) and update
//      `field_field_submission_images` to match its machine name — the
//      nested `field_media_hg_image { url }` shape assumes it points at the
//      same media image type used on the Olympics events.
//   4. Optionally add a taxonomy reference field for category (to power the
//      CATEGORIES filter pills) and update `field_field_category` to match.
//
// Until that content type exists, this query will simply return an empty
// `nodes` array and the page will render its placeholder grid.
export const query = graphql`
  query EverydayCarrySubmissionsQuery {
    submissions: allNodeEverydayCarrySubmission(
      sort: { fields: created, order: DESC }
    ) {
      nodes {
        id
        title
        field_field_name {
          value
        }
        field_field_major {
          value
        }
        field_field_year {
          value
        }
        field_field_items {
          value
        }
        field_field_why_carry {
          value
        }
        field_field_cant_leave_without {
          value
        }
        field_field_unexpected_item {
          value
        }
        relationships {
          field_field_category {
            name
          }
          field_field_submission_images {
            name
            field_media_hg_image {
              alt
            }
            relationships {
              field_media_hg_image {
                url
              }
            }
          }
        }
      }
    }
  }
`