
import * as React from "react"
import { useEffect, useState, useMemo } from "react"
import { graphql, Link } from "gatsby"
import NewNavbar from "../components/new_navbar"
import NewFooter from "../components/new_footer"

import "../styles/page-header.css"
import "../styles/perspectives.css"
import "../styles/all.css"

const DRUPAL_URL = "https://empathybytes.library.gatech.edu"

function PerspectivesPage({ data }) {
  const [selectedImage, setSelectedImage] = useState(null)
  const [columnCount, setColumnCount] = useState(4)
  const [imageRatios, setImageRatios] = useState({})

  // Convert Drupal data into gallery images.
  const perspectiveImages = useMemo(() => {
    return (data?.allNodePerspective?.nodes || [])
      .map((node) => {
        const file =
          node.relationships?.field_photo?.relationships
            ?.field_media_hg_image

        const relativeUrl = file?.uri?.url

        if (!relativeUrl) return null

        return {
          id: node.id,
          src: new URL(relativeUrl, DRUPAL_URL).href,
          title: node.title,
          caption: node.field_field_perspective_caption || "",
          location: node.field_location || "",
          story: node.body?.processed || "",
          alt:
            node.relationships?.field_photo
              ?.field_media_hg_image?.alt || node.title,
        }
      })
      .filter(Boolean)
  }, [data])

  // Adjust column count based on screen width.
  useEffect(() => {
    const updateColumns = () => {
      const width = window.innerWidth

      if (width <= 500) {
        setColumnCount(1)
      } else if (width <= 800) {
        setColumnCount(2)
      } else if (width <= 1100) {
        setColumnCount(3)
      } else {
        setColumnCount(4)
      }
    }

    updateColumns()

    window.addEventListener("resize", updateColumns)

    return () => {
      window.removeEventListener("resize", updateColumns)
    }
  }, [])

  // Read the original dimensions of each photo.
  useEffect(() => {
    let cancelled = false

    Promise.all(
      perspectiveImages.map(
        (image) =>
          new Promise((resolve) => {
            const img = new window.Image()

            img.onload = () => {
              resolve([
                image.id,
                img.naturalHeight / img.naturalWidth,
              ])
            }

            img.onerror = () => {
              resolve([image.id, 1])
            }

            img.src = image.src
          })
      )
    ).then((results) => {
      if (!cancelled) {
        setImageRatios(Object.fromEntries(results))
      }
    })

    return () => {
      cancelled = true
    }
  }, [perspectiveImages])

  // Place each photo into the shortest available column.
  const columns = useMemo(() => {
    const result = Array.from(
      { length: columnCount },
      () => []
    )

    const heights = Array(columnCount).fill(0)

    const sortedImages = [...perspectiveImages].sort(
      (a, b) =>
        (imageRatios[b.id] || 1) -
        (imageRatios[a.id] || 1)
    )

    sortedImages.forEach((image) => {
      const shortestColumn = heights.indexOf(
        Math.min(...heights)
      )

      result[shortestColumn].push(image)

      heights[shortestColumn] +=
        imageRatios[image.id] || 1
    })

    return result
  }, [perspectiveImages, columnCount, imageRatios])

  // Close the enlarged image with Escape.
  useEffect(() => {
    if (!selectedImage) return

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedImage(null)
      }
    }

    window.addEventListener("keydown", handleKeyDown)

    return () => {
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [selectedImage])

  return (
    <>
      <NewNavbar />
      <main className="perspectives-page">
        <h1 className="perspectives-title">Perspectives</h1>

        {/* Pinterest-style masonry gallery */}
        <div
          className="perspectives-gallery"
          aria-label="Perspectives of Georgia Tech photo gallery"
        >
          {columns.map((column, columnIndex) => (
            <div
              className="perspectives-column"
              key={columnIndex}
            >
              {column.map((image) => (
                <button
                  type="button"
                  className="perspective-image-button"
                  key={image.id}
                  onClick={() => setSelectedImage(image)}
                  aria-label={`Enlarge ${image.title}`}
                >
                  <img
                    className="perspective-image"
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                  />

                  <span className="perspective-caption">
                    <span className="perspective-caption-title">
                      {image.title}
                    </span>

                    {image.caption && (
                      <span className="perspective-caption-title">
                        {image.caption}
                      </span>
                    )}

                    {image.location && (
                      <span className="perspective-caption-location">
                        {image.location}
                      </span>
                    )}
                  </span>
                </button>
              ))}
            </div>
          ))}
        </div>

        {/* Link to the Forum page */}
        <section className="perspectives-bottom">
          <Link
            to="/forum/"
            className="perspectives-bottom-button"
          >
            Add Your Story
          </Link>
        </section>

        {/* Fullscreen photo viewer */}
        {selectedImage && (
          <div
            className="perspectives-modal"
            onClick={() => setSelectedImage(null)}
            role="presentation"
          >
            <div
              className="perspectives-modal-content"
              role="dialog"
              aria-modal="true"
              aria-label={selectedImage.title}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                className="perspectives-close"
                onClick={() => setSelectedImage(null)}
                aria-label="Close enlarged image"
              >
                ×
              </button>

              <img
                className="perspectives-modal-image"
                src={selectedImage.src}
                alt={selectedImage.alt}
              />

              <p className="perspectives-modal-caption">
                {selectedImage.title}
                {selectedImage.caption &&
                  ` — ${selectedImage.caption}`}
                {selectedImage.location &&
                  ` — ${selectedImage.location}`}
              </p>

              {selectedImage.story && (
                <div className="perspectives-modal-story">
                  {selectedImage.story
                    .replace(/<[^>]*>/g, "")
                    .trim()}
                </div>
              )}
            </div>
          </div>
        )}

      </main>
      <NewFooter />
    </>
  )
}

export default PerspectivesPage

// Fetch published Perspective entries from Drupal.
export const query = graphql`
  query PerspectivesPageQuery {
    allNodePerspective {
      nodes {
        id
        title
        body {
          processed
        }
        field_field_perspective_caption
        field_location
        relationships {
          field_photo {
            field_media_hg_image {
              alt
            }
            relationships {
              field_media_hg_image {
                uri {
                  url
                }
              }
            }
          }
        }
      }
    }
  }
`

export const Head = () => (
  <title>Perspectives of Georgia Tech | Empathy Bytes</title>
)
