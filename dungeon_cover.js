(() => {
  const cover = document.querySelector(".dungeon-cover");
  const ascii = document.querySelector(".dungeon-cover-ascii");

  if (!cover || !ascii) return;

  function resizeAscii() {
    const availableWidth = cover.clientWidth - 48;
    const availableHeight = cover.clientHeight - 48;

    if (!ascii.offsetWidth || !ascii.offsetHeight) return;

    const scale = Math.min(
      availableWidth / ascii.offsetWidth,
      availableHeight / ascii.offsetHeight,
      1
    );

    ascii.style.setProperty("--ascii-scale", scale);
  }

  if ("ResizeObserver" in window) {
    const observer = new ResizeObserver(resizeAscii);
    observer.observe(cover);
  } else {
    window.addEventListener("resize", resizeAscii);
  }

  resizeAscii();
})();