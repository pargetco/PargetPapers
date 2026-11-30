# Parget Papers

A personal collection of things worth cooking. An original editorial website, inspired by British independent bakeries and restaurants.

44 approved recipes imported from the master Recipe Book index on 30 November 2026. Recipe text lives in recipes-1.js through recipes-4.js; app.js handles navigation and rendering. Existing private-library PDF links were omitted from the website data; print/PDF uses the browser print layout. No build step, external dependencies, analytics or hosting subscription required.

## Publish for free

Make the repository public if you intend to share the collection publicly. In Settings → Pages, choose Deploy from a branch, main, / (root), and Save. GitHub Pages then publishes the site. Check the URL in Settings → Pages after deployment.

## Update

Revise the authoritative recipe in the Recipe Book first. Update its record in the corresponding recipes file and bump the service-worker cache version if necessary. Favourites are stored locally on the reader's device. Home-screen installation and offline behaviour depend on browser support and should be checked on the deployed site.
