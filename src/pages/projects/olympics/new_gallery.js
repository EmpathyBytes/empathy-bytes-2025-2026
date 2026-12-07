import "react-photo-album/styles.css";
import React, { useState } from "react";
import { graphql, Link } from "gatsby";
import NewNavbar from "../../../components/new_navbar";
import NewFooter from "../../../components/new_footer";
import "../../../styles/new_navstyles.css";
import "../../../styles/all.css";
import PhotoAlbum from "react-photo-album";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import galleryMetadata from "../../../data/olympic-gallery-metadata.json"
import "../../../styles/colors.css";

// Back link styles, matching new_timeline.js
const pageStyles = {
  backLinkWrap: {
    margin: "0 auto",
    padding: "0.25rem 1rem 0",
    display: "flex",
  },
  backLink: {
    color: "#ffffff",
    background: "var(--color-brand-accentblue)",
    fontWeight: "bold",
    textDecoration: "underline",
    padding: "20px",
    margin: "10px",
    borderRadius: "12px",
  },
};

const OlympicGallery = ({ data }) => {
  const [index, setIndex] = useState(-1);

// look up metadata by filename for captions
const metadataByFilename = Object.fromEntries(
  galleryMetadata.map((item) => [item.filename, item])
);

// separate file url to get most basic filename
const getFilename = (url = "") =>
  decodeURIComponent(url.split("/").pop().split("?")[0]).replace(/\.[^.]+$/, "");

  // Convert Drupal nodes → PhotoAlbum format
  const photos = data.allNodeOlympicsGalleryImage.nodes
    .map((node) => {
      //check url first
      const url = node.relationships?.field_olympic_gallery_image?.uri?.url;

      // Safety check for missing images
      if (!url) return null;

      const imageUrl = "https://empathybytes.library.gatech.edu" + url;
      const filename = getFilename(url);
      const meta = metadataByFilename[filename];

      return {
        src: imageUrl,

        // fallback dimensions (needed for masonry layout stability)
        width: 4,
        height: 3,

        key: node.id,

        alt: meta?.caption || node.field_caption || "Olympic gallery image",

        // metadata
        caption: meta?.caption || node.field_caption,
        photographer: node.field_photographer_source,
        year: meta?.year,
        date: node.field_date,
      };
    })
    .filter(Boolean);

  return (
    <>
    <NewNavbar />
    <div
      style={{
        padding: "2vw",
        paddingTop: "calc(96px + 2vw)",
        backgroundColor: "#FDFBF6",
        minHeight: "100vh",
        textAlign: "center",
      }}
    >
      <div style={pageStyles.backLinkWrap}>
        <Link to="/new_projects" style={pageStyles.backLink}>
          &lt; Back to Projects
        </Link>
      </div>
      <h1
        style={{
          fontFamily: "Roboto Slab, serif",
          fontWeight: "bold",
          fontSize: "2rem",
          color: "var(--color-brand-accentblue)",
          marginBottom: "1rem",
        }}
      >
        Olympic Gallery
      </h1>

      <p
        style={{
          fontFamily: "Roboto Slab, serif",
          fontSize: "1rem",
          margin: "0 auto 5vw auto",
          maxWidth: "800px",
          color: "var(--color-brand-black)",
          textAlign: "center",
        }}
      >
        Explore our collection of Olympic Village photos. Click any photo to view it in full size.
      </p>

      {/* Photo grid */}
      <div style={{ margin: "0 auto", maxWidth: "90vw" }}>
        <PhotoAlbum
          layout="masonry"
          photos={photos}
          onClick={({ index }) => setIndex(index)}
          render={{
            photo: ({ onClick, style }, { photo }) => (
              <figure
                onClick={onClick}
                style={{
                  ...style,
                  height: "auto",
                  aspectRatio: "auto",
                  margin: 0,
                  background: "#fff",
                  borderRadius: "8px",
                  overflow: "hidden",
                  boxShadow: "0 1px 4px rgba(0,0,0,0.15)",
                }}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  style={{
                    width: "100%",
                    aspectRatio: "4 / 3",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
                <figcaption
                  style={{
                    padding: "0.5rem 0.75rem",
                    fontFamily: "Roboto Slab, serif",
                    fontSize: "0.9rem",
                    color: "var(--color-brand-accentblue)",
                    textAlign: "left"
                  }}
                >
                  {photo.caption}
                  {photo.year && <span> ({photo.year})</span>}
                </figcaption>
              </figure>
            ),
          }}
        />
      </div>

      {/* Lightbox */}
      <Lightbox
        index={index}
        open={index >= 0}
        close={() => setIndex(-1)}
        slides={photos.map((p) => ({
          src: p.src,
          description: `${p.caption || ""}${
            p.photographer ? ` — © ${p.photographer}` : ""
          }`,
        }))}
      />
    </div>
    <NewFooter />
    </>
  );
};

// GraphQL Query (Drupal JSON:API style)
export const query = graphql`
  query NewOlympicGalleryQuery {
    allNodeOlympicsGalleryImage(sort: { field_date: DESC }) {
      nodes {
        id
        field_caption
        field_date(formatString: "YYYY-MM-DD")
        field_photographer_source

        relationships {
          field_olympic_gallery_image {
            uri {
              url
            }
          }
        }
      }
    }
  }
`;

export default OlympicGallery;
