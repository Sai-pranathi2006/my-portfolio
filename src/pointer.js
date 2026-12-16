export const pointer = { x: 0, y: 0, section: "home", cx: 0, cy: 0 };

function detectSection(x, y) {
  const el = document.elementFromPoint(x, y);
  const sec = el && el.closest("[data-section]");
  if (sec) pointer.section = sec.dataset.section;
}

export function startPointerTracking() {
  const onMove = (e) => {
    pointer.cx = e.clientX;
    pointer.cy = e.clientY;
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    detectSection(e.clientX, e.clientY);
  };
  // keeps the section correct while scrolling with a still mouse
  const onScroll = () => detectSection(pointer.cx, pointer.cy);
  const onLeave = () => { pointer.x = 0; pointer.y = 0; };

  window.addEventListener("pointermove", onMove);
  window.addEventListener("scroll", onScroll, { passive: true });
  document.addEventListener("mouseleave", onLeave);
  return () => {
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("scroll", onScroll);
    document.removeEventListener("mouseleave", onLeave);
  };
}
