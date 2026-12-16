/* IWSDA photo gallery. The home page and album share a single photo list. */
(() => {
  const reel = document.querySelector(".photo-reel");
  const grid = document.querySelector(".album-grid");
  if (!reel && !grid) return;
  const delay = 4000;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const campus = [
    {src: "assets/images/xipu-sports.jpg", caption: "Xipu campus sports centre"},
    {src: "assets/images/xipu-courtyard.jpg", caption: "Red brick buildings on Xipu campus"},
    {src: "assets/images/xipu.jpg", caption: "The lakeside at Xipu campus"}
  ];

  async function photoList() {
    const list = Array.isArray(window.IWSDA_PHOTOS) ? [...window.IWSDA_PHOTOS] : [];
    // GitHub Pages generates this JSON from photos uploaded directly to assets/gallery/.
    // The editor and a locally opened ZIP use the bundled list without a network request.
    if (/^https?:$/.test(location.protocol)) {
      try {
        const response = await fetch("assets/gallery-index.json", {cache:"no-cache"});
        if (response.ok) {
          const files = await response.json();
          for (const name of files) {
            if (typeof name !== "string" || /[\\/]/.test(name) || !/\.(jpe?g|png|webp|avif)$/i.test(name)) continue;
            list.push({src:"assets/gallery/" + encodeURIComponent(name), caption:""});
          }
        }
      } catch {
        // A plain static server may serve the unprocessed Liquid template.
      }
    }
    return list.filter(item => item && typeof item.src === "string" && item.src);
  }

  function connectSwipe(el, move) {
    let start;
    el.addEventListener("touchstart", e => {
      start = e.touches.length === 1 ? e.touches[0] : null;
    }, {passive:true});
    el.addEventListener("touchcancel", () => { start = null; });
    el.addEventListener("touchend", e => {
      if (!start || !e.changedTouches[0]) return;
      const dx = e.changedTouches[0].clientX - start.clientX;
      const dy = e.changedTouches[0].clientY - start.clientY;
      start = null;
      if (Math.abs(dx) > 42 && Math.abs(dx) > 1.4 * Math.abs(dy)) {
        if (e.cancelable) e.preventDefault();
        move(dx < 0 ? 1 : -1);
      }
    }, {passive:false});
  }

  function connectArrows(container, move) {
    container.querySelector("[data-photo-prev]").onclick = () => move(-1);
    container.querySelector("[data-photo-next]").onclick = () => move(1);
    container.addEventListener("keydown", e => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      e.preventDefault();
      move(e.key === "ArrowRight" ? 1 : -1);
    });
  }

  const caption = (item, i) => item.caption || "Workshop photo " + (i + 1);
  const photo = (item, i, lazy = false) => {
    const img = new Image();
    img.alt = caption(item, i);
    if (lazy) img.loading = "lazy";
    img.draggable = false;
    img.src = item.src;
    return img;
  };

  function home(items, preview) {
    const count = items.length;
    const frame = reel.querySelector(".photo-frames");
    const number = reel.querySelector(".photo-position");
    const description = reel.querySelector(".photo-description");
    const play = reel.querySelector("[data-photo-play]");
    const viewport = reel.querySelector(".photo-window");
    const status = reel.querySelector("[data-photo-status]");
    let index = 0, timer, nextPhoto;
    let paused = reduced.matches, visible = !("IntersectionObserver" in window);
    let hovered = false;
    function schedule() {
      clearTimeout(timer);
      play.setAttribute("aria-label", paused ? "Play photo slideshow" : "Pause photo slideshow");
      if (count < 2 || document.hidden || !visible || paused || hovered) return;
      // Only preload the next frame, even for a large collection.
      const next = (index + 1) % count;
      nextPhoto = photo(items[next], next);
      timer = setTimeout(() => step(1, false), delay);
    }
    function label() {
      number.textContent = (index + 1) + " / " + count;
      description.textContent = preview ? "Xipu campus preview" : (items[index].caption || "IWSDA 2027");
      viewport.setAttribute("aria-label", "View all photos. " + caption(items[index], index));
    }
    function step(direction, manual = true) {
      if (count < 2) return;
      if (manual) paused = true;
      const old = frame.lastElementChild;
      index = (index + direction + count) % count;
      const incoming = nextPhoto && nextPhoto.getAttribute("src") === items[index].src
        ? nextPhoto : photo(items[index], index);
      nextPhoto = null;
      for (const anim of frame.getAnimations({subtree:true})) anim.finish();
      frame.replaceChildren(old, incoming);
      if (!reduced.matches && incoming.animate) {
        const timing = { duration: 560, easing: "cubic-bezier(.22,.67,.25,1)" };
        const shift = n => "translateX(" + n * 100 + "%)";
        old.animate([{transform:shift(0)}, {transform:shift(-direction)}], timing).onfinish = () => old.remove();
        incoming.animate([{transform:shift(direction)}, {transform:shift(0)}], timing);
      } else old.remove();
      label();
      if (manual) status.textContent = number.textContent + ". " + caption(items[index], index);
      schedule();
    }
    frame.replaceChildren(photo(items[0], 0, true));
    label();
    if (count < 2) return;
    reel.querySelector(".photo-buttons").hidden = false;
    number.hidden = false;
    connectArrows(reel, step);
    connectSwipe(viewport, step);
    play.onclick = () => { paused = !paused; schedule(); };
    viewport.addEventListener("pointerenter", e => {
      if (e.pointerType === "mouse") { hovered = true; schedule(); }
    });
    viewport.addEventListener("pointerleave", () => { hovered = false; schedule(); });
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(entries => {
        visible = entries[0].isIntersecting;
        schedule();
      });
      observer.observe(reel);
    }
    document.addEventListener("visibilitychange", schedule);
    reduced.addEventListener("change", () => { if (reduced.matches) paused = true; schedule(); });
    schedule();
  }

  function album(items, preview) {
    const count = items.length;
    const countLabel = document.querySelector(".album-count");
    countLabel.textContent = count + (count === 1 ? " photo" : " photos");
    countLabel.hidden = false;
    if (!preview) {
      document.querySelector("#album-title").textContent = "Workshop photos";
      document.querySelector("#album-intro").hidden = true;
      document.querySelector(".album-credit").hidden = true;
    }
    const viewer = document.querySelector("#photo-viewer");
    const stage = viewer.querySelector(".viewer-stage");
    const title = viewer.querySelector(".viewer-title");
    const position = viewer.querySelector(".viewer-index");
    let current = 0;
    function show(i) {
      current = (i + count) % count;
      const item = items[current];
      stage.replaceChildren(photo(item, current));
      position.textContent = (current + 1) + " / " + count;
      title.textContent = caption(item, current);
    }
    const fragment = document.createDocumentFragment();
    items.forEach((item, i) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "album-tile";
      button.setAttribute("aria-label", "Enlarge " + caption(item, i) + " (" + (i+1) + " of " + count + ")");
      const thumb = document.createElement("span");
      thumb.className = "thumb";
      const zoom = document.createElement("span");
      zoom.className = "zoom-mark";
      zoom.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M9 4H4v5M15 4h5v5M4 15v5h5M20 15v5h-5"/></svg>';
      thumb.append(photo(item, i, true), zoom);
      button.append(thumb);
      if (item.caption) {
        const label = document.createElement("span");
        label.className = "album-label";
        label.textContent = item.caption;
        button.append(label);
      }
      button.onclick = () => { show(i); viewer.showModal(); };
      fragment.append(button);
    });
    grid.replaceChildren(fragment);
    viewer.querySelector("[data-close]").onclick = () => viewer.close();
    viewer.addEventListener("close", () => stage.replaceChildren());
    if (count > 1) {
      connectArrows(viewer, d => show(current + d));
      connectSwipe(stage, d => show(current + d));
    } else {
      for (const control of viewer.querySelectorAll("[data-photo-next],[data-photo-prev]")) control.hidden = true;
    }
  }
  photoList().then(list => {
    const preview = list.length === 0;
    const items = preview ? campus : list;
    if (reel) home(items, preview);
    if (grid) album(items, preview);
  });
})();
