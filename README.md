# IWSDA 2027 · Chengdu

The 12th International Workshop on Signal Design and Its Applications in Communications

[Conference website](https://iwsda2027.github.io/) 

## Photo gallery

Open the homepage and scroll below **Past workshops**, or use **Photo gallery** in the menu. The three Xipu campus images form a temporary preview. They disappear from the album when you publish the first conference photo. Two or more photos start the horizontal slideshow. Visitors can pause it, use the arrows, or swipe. Selecting a thumbnail on the gallery page opens the full image. Press Escape to close it. With reduced motion enabled, press Play to start.

### First installation

Extract the website ZIP and upload the files and the entire `assets` folder to the repository root. Keep the folder structure intact, including `assets/gallery-index.json`. The website contains nine HTML pages. Each has the Photo gallery tab.

### Adding photos directly on GitHub

1. In the repository, open `assets/gallery/`. Choose **Add file** and then **Upload files**.
2. Add JPG, JPEG, PNG, WebP or AVIF files directly to that folder. Use names like `001.jpg`, `002.jpg` and `003.jpg` to set the order.
3. Commit the upload. After GitHub Pages rebuilds the site, reload the homepage and the gallery.

The default GitHub Pages Jekyll build generates the photo list from that folder. To check it, open `assets/gallery-index.json` on the published site. It should contain a JSON list. If your host does not run Jekyll or you are opening local files, use the offline editor.

### Adding photos using the offline editor

1. Open the editor in a browser. Choose **Photo gallery** and **Add photos**. You can select several photos, add captions, and use the up and down arrows to reorder them.
2. Use **Homepage slideshow** or **Full gallery** to check the result. **Save editable copy** keeps the album and sponsor settings for next time. Use your latest saved copy when adding more photos.
3. After the first installation, choose **Download gallery ZIP** for a photo-only update. Extract the archive and merge its `assets` folder into the repository root. This updates `assets/photos.js` and the photos in `assets/gallery/editor/` without replacing your pages. Commit the changes.

The editor lists its photos first, followed by direct uploads. Avoid adding the same image both ways. A saved editor is a local copy and does not import future changes from GitHub. Removing an image from the album hides it from the gallery. To remove the underlying file from the current site, also delete it from the repository.

Only publish photos approved for public viewing. Web-sized copies will load faster than camera originals. Keep the offline editor and personal working files outside the public repository.

The slideshow interval is the value of `delay` in `assets/gallery.js`, in milliseconds. The initial setting is 4000.
