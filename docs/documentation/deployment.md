# Deployment and publishing

**Deployment is maintainer-only.** Don't run deployment scripts or change production hosting settings unless your Web lead has approved the process and given you the correct instructions.

## Before requesting a release

1. Make sure the code change has been reviewed and merged according to team policy.
2. Test the affected pages locally and note any Drupal content dependencies.
3. Share the PR, screenshots or test results, and any known issues with the maintainer responsible for releases.
4. Ask which environment or site URL should be checked after deployment.

## After a maintainer publishes the change

Check the affected page, navigation links, images, and mobile layout. If the task uses Drupal content, verify that the intended item is visible. Report any difference between the tested local version and the published site.

## For maintainers updating this guide

The repository includes a deployment script, but that alone doesn't establish the currently approved release process. Older Web documents describe Plesk and GitHub Pages workflows; their current status needs confirmation from the team.

The lead should document the actual deployment owner, hosting destination, required checks, approved commands, how Drupal edits trigger rebuilds, and rollback procedure in a team-approved location. Do not place private webhook URLs or credentials in this public Wiki.

**Related:** [Content lifecycle](content-lifecycle.md) · [Troubleshooting](troubleshooting.md)
