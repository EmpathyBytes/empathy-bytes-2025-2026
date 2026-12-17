# Set up the Web team website

This guide gets the EmpathyBytes website running locally. Do these steps first, before making code changes.

## 1. Get access and install tools

- Ask your Web team lead for access to the [GitHub repository](https://github.com/EmpathyBytes/empathy-bytes-2025-2026) and your first task.
- Install Git, Node.js/npm, and VS Code (or another editor).
- Ask which Node.js version the team currently uses. If you already have Node installed, check it with `node --version` and `npm --version`.
- You do **not** need Drupal administrator access just to run the frontend.

## 2. Clone the repository

Open a terminal and run:

```bash
git clone https://github.com/EmpathyBytes/empathy-bytes-2025-2026.git
cd empathy-bytes-2025-2026
```

If you already cloned the repository, open that folder instead of cloning it again.

## 3. Install and start the site

```bash
npm ci
npm run develop
```

Then open `http://localhost:8000/` in your browser. The first build may take a little while.

`npm ci` installs packages using the lockfile. If it fails, keep the error message and check with your lead before deleting the lockfile or changing package versions. Depending on the branch and Node version, your team may recommend a different install command.

Stop the server with `Ctrl+C` when finished.

## 4. Find the main folders

| Path | What you'll usually find |
| --- | --- |
| `src/pages/` | Website pages and routes |
| `src/components/` | Reusable React components |
| `src/styles/` | CSS files |
| `src/templates/` | Templates for Drupal-backed pages |
| `src/images/` | Local image assets |
| `gatsby-config.js` | Gatsby plugins and Drupal connection settings |
| `gatsby-node.js` | Code that creates pages during Gatsby builds |
| `package.json` | Available npm commands and dependencies |

Try opening a page in `src/pages/`, finding a component that page imports, and locating its CSS.

## 5. Check your setup

- [ ] The development server starts without a blocking error.
- [ ] The homepage loads at `localhost:8000`.
- [ ] You can open another page.
- [ ] You can identify one React component and its styling.
- [ ] You can stop and restart the server.

If Drupal-backed content isn't loading, check the [troubleshooting guide](../documentation/troubleshooting.md) and ask whether the CMS data source is available.

## Next step

Go to [Frontend onboarding](frontend.md), then read the [GitHub workflow](github-workflow.md). If you're working on CMS content, read [Backend onboarding](backend.md) as well.
