# shermandata.com - file guide

Put these files in your site folder, keeping the structure (`css/`, `js/`, plus your existing `images/` and `links/`).
You can delete the old `css/stylesIndex.css`, `stylesProjects.css`, `stylesIndividualProjects.css`. Bootstrap is no longer used.

## Add a new project (2 steps)
1. Copy `project-template.html` to `projectYourThing.html` and fill it in.
2. Add one block to `js/projects-data.js`. It then appears on `projects.html` automatically.
   To feature it on the home page, add its `id` to `FEATURED_PROJECT_IDS` in the same file.

## Change the nav, footer, email, resume or social links
Edit the constants at the top of `js/site.js`. Every page updates.

## Change colours
Edit the variables at the top of `css/styles.css`.
