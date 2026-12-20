(() => {
  const viewer = document.getElementById("image-viewer");
  if (viewer && typeof viewer.showModal === "function") {
    const picture = document.getElementById("viewer-image");
    const caption = document.getElementById("viewer-caption");
    const original = document.getElementById("viewer-original");
    const close = document.getElementById("viewer-close");
    let trigger;
    document.querySelectorAll(".image-expand").forEach(link => {
      link.addEventListener("click", event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
        event.preventDefault();
        trigger = link;
        const img = link.querySelector("img");
        picture.src = link.href;
        picture.alt = img.alt;
        caption.textContent = link.dataset.caption || img.alt;
        original.href = link.href;
        viewer.showModal();
        close.focus();
      });
    });
    close.addEventListener("click", () => viewer.close());
    viewer.addEventListener("click", event => { if (event.target === viewer) viewer.close(); });
    viewer.addEventListener("close", () => { if (trigger) trigger.focus(); });
  }
  const index = document.querySelector(".case-index");
  if (index) {
    const links = Array.from(index.querySelectorAll('ol a'));
    const sections = links.map(link => document.getElementById(link.hash.slice(1))).filter(Boolean);
    const update = () => {
      let current = sections[0];
      for (const section of sections) if (section.getBoundingClientRect().top <= 130) current = section;
      for (const link of links) {
        if (link.hash === "#" + current?.id) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      }
    };
    window.addEventListener("scroll", update, {passive: true});
    window.addEventListener("resize", update);
    update();
  }
})();
