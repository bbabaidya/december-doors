# HOW TO USE YOUR SITE

## What is where (the two halves)

- The FRONTEND is what she sees: index.html (the page), style.css (the look),
  app.js (the behaviour). You almost never need to touch these.
- The "BACKEND" is just one file: data.js. It holds her name, the 24 notes and
  the photo paths. There is no server on purpose, so nothing can break at
  midnight on her phone.

## How publishing works here

1. Every file lives in this GitHub repository.
2. GitHub Pages serves the repository as a website automatically (see
   .github/workflows/deploy.yml).
3. When any file changes and is committed, GitHub re-publishes the site in
   about a minute. That is the whole pipeline.

## To change a note or add a photo (no tools needed)

1. Open the repository on github.com and click data.js.
2. Click the pencil icon to edit.
3. Change the message text (keep the quotes), or set a photo path like
   photo: "photos/day07.jpg" and upload that photo into a photos/ folder
   (Add file > Create new folder > photos, then upload into it).
4. Click Commit changes. The site re-publishes itself in about a minute.

## Important

- Anyone who has the link can see the site, and the photos are reachable by
  their direct address. Do not put anything you would not want a stranger to
  see. Ask Fo for a secret-question lock if you want the site itself gated.
- Do not delete .github/workflows/deploy.yml; it is what publishes the site.
