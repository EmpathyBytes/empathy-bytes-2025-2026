const path = require('path');

exports.onCreateWebpackConfig = ({
  // rules,
  // loaders,
  // plugins,
  actions
}) => {
  actions.setWebpackConfig({
    module: {
      rules: [
        {
          test: /\.(glb|gltf)$/i,
          use: {
            loader: "url-loader",
            options: {
              limit: 8192,
            },
          }
        },
      ]
    }
  })
}

exports.createSchemaCustomization = ({ actions }) => {
  const { createTypes } = actions;

  createTypes(`
    type OlympicsTimelineEventUrl {
      value: String
    }

    type node__olympics_timeline_event implements Node {
      field_field_event_subtitle: String
      field_field_event_url: OlympicsTimelineEventUrl
    }

    type node__olympics_gallery_image implements Node {
      field_caption: String
      field_date: Date @dateformat
    }

    type PerspectiveBody {
      value: String
      processed: String
    }

    type node__perspective implements Node {
      body: PerspectiveBody
    }
  `);
};

exports.createResolvers = ({ createResolvers }) => {
  createResolvers({
    node__perspective: {
      body: {
        type: "PerspectiveBody",
        resolve(source) {
          if (Array.isArray(source.body)) {
            return source.body[0] || null;
          }

          return source.body || null;
        }
      }
    }
  });
};

// Runs a GraphQL Call
exports.createPages = async ({actions, graphql}) => {
    const { createPage, createRedirect } = actions;

    // The redesigned home page now lives at "/" (src/pages/index.js)
    createRedirect({
      fromPath: "/new-home",
      toPath: "/",
      isPermanent: true,
      redirectInBrowser: true,
    });

    createRedirect({
      fromPath: "/olympic-timeline",
      toPath: "/projects/olympics/timeline",
      isPermanent: true,
      redirectInBrowser: true,
    });

    createRedirect({
      fromPath: "/olympic-gallery",
      toPath: "/projects/olympics/gallery",
      isPermanent: true,
      redirectInBrowser: true,
    });

    /**
     * GENERATING COLLECTION PAGES
     */
    const collections = await graphql(`
    {
        allNodeCollection {
          nodes {
            id
            title
            path {
                alias
            }
          }
        }
      }
    `);

    collections.data.allNodeCollection.nodes.forEach((collectionData) => {
      const isOlympicsCollection =
        (collectionData.title || "").trim().toLowerCase() === "olympics at georgia tech";

      if (isOlympicsCollection) {
        return;
      }

      createPage({
        path: "/projects" + collectionData.path.alias,
        component: path.resolve(`src/templates/collection.js`),
        context: {
          CollectionTitle: collectionData.title,
        },
      });

      // Redesigned folder page listing this collection's interviews
      createPage({
        path: "/new_projects" + collectionData.path.alias,
        component: path.resolve(`src/templates/new_collection.js`),
        context: {
          CollectionTitle: collectionData.title,
        },
      });

      createPage({
        path: "/project-details" + collectionData.path.alias,
        component: path.resolve(`src/pages/new_details.js`),
        context: {
          id: collectionData.id,
        },
      });
    });

        /**
     * GENERATING ARTICLE PAGES
     */
    // This is specifically for article pages
    const articles = await graphql(`
    {
        allNodeArticle {
          nodes {
            id
            title
            path {
                alias
            }
            relationships {
              field_tags {
                relationships {
                  node__collection {
                    title
                    path {
                      alias
                    }
                  }
                }
              }
            }
          }
        }
      }
    `);

    // Looping through the data gathered, creating a page for each component
    articles.data.allNodeArticle.nodes.map(articleData =>
        createPage({
            path: "/projects" 
            + articleData.relationships.field_tags[0].relationships.node__collection[0].path.alias            
            + articleData.path.alias,
            
            component: path.resolve(`src/templates/article.js`),
            context: {
                ArticleId: articleData.id,
            },
        })
    );

    // Redesigned interview pages, linked from the new interview folder pages
    articles.data.allNodeArticle.nodes.forEach((articleData) => {
      const collection =
        articleData.relationships.field_tags[0].relationships.node__collection[0];

      createPage({
        path: "/new_projects" + collection.path.alias + articleData.path.alias,
        component: path.resolve(`src/templates/new_article.js`),
        context: {
          ArticleId: articleData.id,
          CollectionTitle: collection.title,
          CollectionPath: collection.path.alias,
        },
      });
    });
}