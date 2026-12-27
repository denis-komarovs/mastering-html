const header = document.querySelector("body > header");

function updateNavigationOffsets() {
    const headerBottom = header?.getBoundingClientRect().bottom ?? 0;
    document.documentElement.style.setProperty("--header-height", `${headerBottom}px`);
}

if ("ResizeObserver" in window) {
    const observer = new ResizeObserver(updateNavigationOffsets);
    if (header) observer.observe(header);
}

window.addEventListener("resize", updateNavigationOffsets);
updateNavigationOffsets();