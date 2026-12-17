import React, { useEffect, useState } from "react";
import { graphql } from "gatsby";
import NewNavbar from "../components/new_navbar";
import NewFooter from "../components/new_footer";
import ProjectCard from "../components/ProjectCard";
import FilterChips from "../components/FilterChips";
import "../styles/new_projects.css";
import "../styles/new_navstyles.css";
import "../styles/all.css";
import PageHeader from "../components/pageHeader";
import buzzingThoughtsLogo from "../images/emotions_page_ui/buzzing_thoughts_logo_gold.png";

const DRUPAL_BASE_URL = "https://empathybytes.library.gatech.edu";

// "Sort by" options
const CATEGORY_OPTIONS = [
  { value: "all", label: "All" },
  { value: "olympics", label: "Olympics" },
  { value: "web", label: "Web" },
  { value: "media", label: "Media" },
  { value: "vr", label: "VR/XR" },
  { value: "app", label: "App" },
  { value: "interviews", label: "Interviews" },
];

// Collections have no category field in Drupal yet, so each category matches
// title keywords, the same way the current Projects page does. Categories with
// no keywords show an empty state until their collections are decided.
// TODO: replace with a category field in Drupal once the media team adds one.
const CATEGORY_KEYWORDS = {
  web: ["distance math"],
  media: ["behind the scenes"],
  vr: [],
  app: ["covid"],
  interviews: [],
};

// Interview collections from the old Projects page. Each one opens a folder
// page listing its interviews (src/templates/new_collection.js).
const INTERVIEW_COLLECTIONS = [
  "makerspaces",
  "miscellaneous",
  "distance math",
  "covid freshmen and reconnecting to campus",
  "behind the scenes",
];

const isInterviewCollection = (collection) =>
  INTERVIEW_COLLECTIONS.includes((collection.title || "").trim().toLowerCase());

const isOlympics = (collection) =>
  (collection.title || "").trim().toLowerCase() === "olympics at georgia tech";

// Standalone project pages that are not Drupal collections
const STANDALONE_PROJECTS = [
  {
    id: "six-word-memoirs",
    title: "Six-Word Memoirs",
    customLink: "/memoirs",
    categories: ["media"],
  },
  {
    id: "perspectives",
    title: "Perspectives of Georgia Tech",
    customLink: "/perspectives",
    categories: ["media"],
  },
  {
    id: "emotions-map",
    title: "Emotions Map",
    customLink: "/emotions-page",
    categories: ["web"],
    image: buzzingThoughtsLogo,
    imageFit: "contain",
  },
  {
    id: "stories-from-stingers",
    title: "Stories from Stingers",
    customLink: "/notes",
    categories: ["media"],
  },
  {
    id: "burning-house",
    title: "Burning House",
    customLink: "/burning-house",
    categories: ["media"],
    imageFit: "contain",
  },
];

const matchesCategory = (collection, category) => {
  if (category === "all") return true;
  if (collection.categories) return collection.categories.includes(category);
  if (category === "olympics") return collection.isOlympicsProject === true;
  if (category === "interviews") return isInterviewCollection(collection);
  const title = (collection.title || "").toLowerCase();
  return (CATEGORY_KEYWORDS[category] || []).some((keyword) => title.includes(keyword));
};

// The Olympics collection has its own hub page instead of the collection template
// Interview collections open their folder page of interviews.
const collectionLink = (collection) => {
  if (collection.customLink) return collection.customLink;
  if (isInterviewCollection(collection)) return "/new_projects" + collection.path.alias;
  return "/project-details" + collection.path.alias;
};

const collectionImage = (collection) => {
  if (collection.image) return collection.image;
  const url = collection.relationships?.field_image?.uri?.url;
  return url ? DRUPAL_BASE_URL + url : undefined;
};

function NewProjectsPage({ data, location }) {
  const [category, setCategory] = useState("all");

  // Open a tab from the URL, e.g. /new_projects/?category=interviews
  // (used by the "Back to Projects" link on the interview folder pages).
  useEffect(() => {
    const fromUrl = new URLSearchParams(location?.search).get("category");
    if (CATEGORY_OPTIONS.some((option) => option.value === fromUrl)) {
      setCategory(fromUrl);
    }
  }, [location?.search]);

  // Finding the original olympics collection
  const olympicsCollection = data.collections.nodes.find(isOlympics);

  // Creating separate timeline and gallery cards
  const olympicsProjects = olympicsCollection
    ? [
        {
          ...olympicsCollection,
          id: "olympics-timeline",
          title: "Olympics Timeline",
          customLink: "/projects/olympics/new_timeline",
          isOlympicsProject: true,
        },
        {
          ...olympicsCollection,
          id: "olympics-gallery",
          title: "Olympics Gallery",
          customLink: "/projects/olympics/new_gallery",
          isOlympicsProject: true,
        },
      ]
    : [];

  // The Perspectives card uses the first Perspective photo from Drupal
  const perspectivePhoto =
    data.perspectives?.nodes?.[0]?.relationships?.field_photo?.relationships
      ?.field_media_hg_image?.uri?.url;
  // Stories from Stingers uses the first handwritten note scan, and
  // Burning House uses its bed illustration, both from Drupal.
  const notePhoto = data.notes?.nodes?.[0]?.relationships?.field_note?.uri?.url;
  const burningHousePhoto =
    data.burningHouse?.nodes?.[0]?.relationships?.field_media_hg_image?.uri?.url;
  const drupalCovers = {
    perspectives: perspectivePhoto,
    "stories-from-stingers": notePhoto,
    "burning-house": burningHousePhoto,
  };
  const standaloneProjects = STANDALONE_PROJECTS
    // Keep the project definition and route available while temporarily hiding its card.
    .filter((project) => project.id !== "burning-house")
    .map((project) =>
      drupalCovers[project.id]
        ? { ...project, image: DRUPAL_BASE_URL + drupalCovers[project.id] }
        : project
    );

  // replacing the original olympics card with two new cards
  const collections = [
    ...olympicsProjects,
    ...standaloneProjects,
    ...data.collections.nodes.filter(
      (collection) => !isOlympics(collection)
    ),
  ];
  const visibleCollections = collections.filter((collection) => matchesCategory(collection, category));

  return (
    <>
      <NewNavbar />
      <PageHeader
        title="Projects"
        subtitle="Explore the interview collections and projects created by Empathy Bytes students."
      />

      <main className="new-projects-page">
        <section className="new-projects-filter" aria-labelledby="new-projects-sort-heading">
          <h2 id="new-projects-sort-heading" className="new-projects-sort-heading">Sort by</h2>
          <FilterChips
            options={CATEGORY_OPTIONS}
            selected={category}
            onSelect={setCategory}
            label="Sort projects by"
          />
        </section>

        {visibleCollections.length > 0 ? (
          <div className="new-projects-grid">
            {visibleCollections.map((collection) => (
              <ProjectCard
                key={collection.id}
                title={collection.title}
                link={collectionLink(collection)}
                image={collectionImage(collection)}
                imageFit={collection.imageFit}
              />
            ))}
          </div>
        ) : (
          <p className="new-projects-empty">No projects in this category yet.</p>
        )}
      </main>

      <NewFooter />
                    </>
  );
}

export const query = graphql`
  query NewProjectsQuery {
    perspectives: allNodePerspective(limit: 1) {
      nodes {
        relationships {
          field_photo {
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
    notes: allNodeHa(filter: { status: { eq: true } }, limit: 1) {
      nodes {
        relationships {
          field_note {
            uri {
              url
            }
          }
        }
      }
    }
    burningHouse: allMediaHgImage(
      filter: { name: { eq: "Burning House - Bed" } }
      limit: 1
    ) {
      nodes {
        relationships {
          field_media_hg_image {
            uri {
              url
            }
          }
        }
      }
    }
    collections: allNodeCollection {
      nodes {
        id
        title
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
`;

export default NewProjectsPage;

export const Head = () => (
  <>
    <link rel="icon" type="image/png" href="https://educast.library.gatech.edu/static/empbytes-8c9db7ee75f110e619f7d85cb8b170c5.jpg" />
    <title>Projects | Empathy Bytes VIP</title>
    <meta
      name="description"
      content="Explore Empathy Bytes VIP's interview collections and projects documenting the stories of communities at Georgia Tech and beyond."
    />
  </>
);
