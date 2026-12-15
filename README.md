# IWSDA 2027 · Chengdu

The 12th International Workshop on Signal Design and Its Applications in Communications

[Conference website](https://iwsda2027.github.io/) · [GitHub repository](https://github.com/IWSDA2027/iwsda2027.github.io)

## Preview and deployment

Open `index.html` in a browser. The site uses relative paths and includes its images, fonts and scripts. There is no build or package installation step.

To update GitHub Pages, extract the website archive and place its contents at the root of the existing site repository. Keep `index.html` next to `assets/` and the seven other HTML files. Review the changes and commit them to the branch configured for GitHub Pages. Check the published page after the deployment completes.

## Content updates

- `index.html` contains the welcome text, call for papers, dates, sponsors, contacts, workshop history and slideshow. Keep each slide, caption and corresponding control in sync.
- Update the tentative dates in the homepage date list when confirmed. The month and year also appear in each page header, title description and selected body paragraphs.
- The call for papers PDF and submission portal are pending. Add the confirmed links to the homepage and `submission.html` when available. Keep the IEEE templates anchor `#templates`.
- Update `committees.html`, `program.html`, `keynote.html` and `registration.html` as details are confirmed. Travel and city information are in `attendee.html` and `chengdu.html`.
- The navigation and footer are present in each page so readers can browse without JavaScript. Apply shared text changes to all eight pages.

## Editing the sponsor logos

The header on all eight pages and the sponsor section of the homepage share two files. Replace the images under `assets/logos/` using the same PNG filenames to update every page. The sponsor image also supplies the browser tab icon. The CSS fits each image within its assigned space without stretching it.

- `swjtu.png` is the sponsor logo. The initial [SWJTU crest](https://en.wikipedia.org/wiki/File:SWJTULogo.png) is accompanied by the university name in the sponsor section.
- `ieee-chengdu.png` is the technical co-sponsor logo. The initial [IEEE Chengdu Section mark](https://webinabox.vtools.ieee.org/wibp_home/index/R00206) comes from the section website.

The offline editor can update these files and their labels together. Keep the editor separate from the published website. Export the site ZIP for deployment and save an editable copy for future changes. The editor uses its bundled website, so later changes made directly on GitHub are not synchronized with it.

Verify the co-sponsorship status and any logo approvals with the organizers before publishing. The status is shown in the header, homepage and paper submission guidelines.

## Design and assets

The shared palette uses deep teal (`#00333F`), vermilion (`#C32D10`) and ivory (`#FFF3E2`). Set the main colors in `assets/style.css`. The decorative wave lines are in `assets/waves.svg`. The locally hosted Manrope and Source Sans 3 fonts include their SIL Open Font License texts in `assets/fonts/`.

The carousel in `assets/main.js` advances every eight seconds. It supports arrows, swipe, slide selection and pause. Manual navigation pauses autoplay. Reduced-motion users start with autoplay off.

The seven [banner images](assets/images/readme.md) are AI illustrations. Their scenes are composites, and they should not be used for directions or to identify a confirmed venue.
