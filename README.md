# Thomas Corcoran Portfolio

A static three-page portfolio built with HTML, CSS, and vanilla JavaScript.

## Pages
- `index.html` — Home: photo + bio, scrolling project carousel, experience & education
- `work.html` — Grid of all school and personal projects (filterable)
- Resume — the nav links straight to `documents/CorcoranThomas_Resume.pdf`
- `projects/<slug>.html` — one page per project (placeholder content to fill in)

## Adding or editing projects
All project cards come from **`js/projects.js`**. Each entry has a `slug`
(matching `projects/<slug>.html`), title, tags, course, `type`
(`school` / `personal`), a cover `image`, and `featured: true` to show it
in the Home carousel. To add a project: add an entry there, then copy any
file in `projects/` to `projects/<slug>.html` and edit it.

## Run locally
Open `index.html` in a browser, or use VS Code's **Live Server** extension.

## Still to do
- Replace `YOUR-USERNAME`, the LinkedIn URL, and `your-email@example.com` in the footers.
- Fill in each project page in `projects/`.
- Add cover images for projects that don't have one yet (Robotic Arm, ME218A,
  Force Measurement, Ceramics — the ceramics photos are .HEIC, which browsers
  can't show; export them as .jpg).
