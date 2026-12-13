
import * as React from "react"
import { useState } from "react"
import Layout from "../components/layout"

import "../styles/forum.css"
import "../styles/all.css"

export default function ForumPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    category: "",
    story: "",
  })

  const [photo, setPhoto] = useState(null)
  const [showMessage, setShowMessage] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))

    setShowMessage(false)
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    // Frontend prototype only.
    // No information is sent or stored.
    setShowMessage(true)
  }

  return (
    <Layout>
      <main className="forum-page">
        <section className="forum-card">
          <div className="forum-card-header">
            <span className="forum-eyebrow">
              Add your perspective
            </span>

            <h1>Tell us your story</h1>

            <div className="forum-title-line" />

            <p>
              Share an experience or perspective from
              your time at Georgia Tech.
            </p>
          </div>

          <form
            className="forum-form"
            onSubmit={handleSubmit}
          >
            <div className="forum-field">
              <label htmlFor="forum-name">
                Your name
              </label>

              <input
                id="forum-name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="forum-field">
              <label htmlFor="forum-email">
                Email address
              </label>

              <input
                id="forum-email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="forum-field">
              <label htmlFor="forum-category">
                Your perspective
              </label>

              <select
                id="forum-category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
              >
                <option value="" disabled>
                  Select a category
                </option>

                <option value="campus">
                  Campus life
                </option>

                <option value="community">
                  Community
                </option>

                <option value="academics">
                  Academics
                </option>

                <option value="personal">
                  Personal experience
                </option>

                <option value="other">
                  Other
                </option>
              </select>
            </div>

            <div className="forum-field">
              <label htmlFor="forum-story">
                Tell your story
              </label>

              <textarea
                id="forum-story"
                name="story"
                value={formData.story}
                onChange={handleChange}
                placeholder="Write your story here..."
                rows={6}
                required
              />
            </div>

            <div className="forum-field">
              <label htmlFor="forum-photo">
                Add an image
                <span className="forum-optional">
                  (optional)
                </span>
              </label>

              <label
                htmlFor="forum-photo"
                className="forum-upload"
              >
                <span className="forum-upload-icon">
                  +
                </span>

                <span>
                  {photo
                    ? photo.name
                    : "Choose an image to upload"}
                </span>
              </label>

              <input
                id="forum-photo"
                type="file"
                accept="image/*"
                className="forum-file-input"
                onChange={(event) => {
                  setPhoto(event.target.files?.[0] || null)
                  setShowMessage(false)
                }}
              />
            </div>

            <button
              type="submit"
              className="forum-submit"
            >
              Submit Story
              <span aria-hidden="true">→</span>
            </button>

            {showMessage && (
              <p
                className="forum-message"
                role="status"
              >
                This is a frontend preview.
                Your story has not been submitted
                or saved.
              </p>
            )}
          </form>
        </section>
      </main>
    </Layout>
  )
}

export const Head = () => (
  <title>Share Your Story | Empathy Bytes</title>
)
