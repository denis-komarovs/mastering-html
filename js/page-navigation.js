const header = document.querySelector("body > header");
const scrollExamples = document.querySelectorAll("[data-scroll-focus]");

function updateNavigationOffsets() {
    const headerBottom = header?.getBoundingClientRect().bottom ?? 0;
    document.documentElement.style.setProperty("--header-height", `${headerBottom}px`);
}

function updateScrollFocus() {
    scrollExamples.forEach(example => {
        if (example.scrollWidth > example.clientWidth) {
            example.setAttribute("tabindex", "0");
        } else if (document.activeElement !== example) {
            example.removeAttribute("tabindex");
        }
    });
}

if ("ResizeObserver" in window) {
    const observer = new ResizeObserver(updateNavigationOffsets);
    if (header) observer.observe(header);

    const scrollObserver = new ResizeObserver(updateScrollFocus);
    scrollExamples.forEach(example => scrollObserver.observe(example));
}

window.addEventListener("resize", updateNavigationOffsets);
window.addEventListener("resize", updateScrollFocus);
scrollExamples.forEach(example => example.addEventListener("blur", () => {
    setTimeout(updateScrollFocus, 0);
}));
updateNavigationOffsets();
updateScrollFocus();