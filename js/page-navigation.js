const header = document.querySelector("body > header");
const mainNavigation = header?.querySelector('nav[aria-label="Main"]');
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

if (header && mainNavigation) {
    const menuButton = document.createElement("button");
    const menuIcon = document.createElement("span");
    const menuLabel = document.createElement("span");
    const mobileScreen = window.matchMedia("(max-width: 40rem)");

    menuButton.type = "button";
    menuButton.className = "site-menu-button";
    menuButton.setAttribute("aria-expanded", "false");
    if (!mainNavigation.id) mainNavigation.id = "site-navigation";
    menuButton.setAttribute("aria-controls", mainNavigation.id);
    menuIcon.className = "site-menu-icon";
    menuIcon.setAttribute("aria-hidden", "true");
    menuIcon.textContent = "☰";
    menuLabel.textContent = "Menu";
    menuButton.append(menuIcon, menuLabel);
    mainNavigation.before(menuButton);
    header.classList.add("has-mobile-menu");

    function setMenuOpen(open) {
        menuButton.setAttribute("aria-expanded", String(open));
        updateNavigationOffsets();
    }

    menuButton.addEventListener("click", () => {
        const open = menuButton.getAttribute("aria-expanded") !== "true";
        // Keep the two floating controls from covering each other on a small screen
        if (open) document.dispatchEvent(new Event("site-menu:open"));
        setMenuOpen(open);
    });
    document.addEventListener("discovery:open", () => {
        if (mainNavigation.contains(document.activeElement)) document.querySelector(".discovery-launcher")?.focus();
        setMenuOpen(false);
    });
    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true" && header.contains(document.activeElement)) {
            setMenuOpen(false);
            menuButton.focus();
        }
    });
    document.addEventListener("focusin", event => {
        if (menuButton.getAttribute("aria-expanded") === "true" && !header.contains(event.target)) {
            setMenuOpen(false);
        }
    });
    document.addEventListener("pointerdown", event => {
        if (menuButton.getAttribute("aria-expanded") === "true" && !header.contains(event.target)) {
            if (mainNavigation.contains(document.activeElement)) menuButton.focus();
            setMenuOpen(false);
        }
    });
    mainNavigation.addEventListener("click", event => {
        if (menuButton.getAttribute("aria-expanded") === "true" && event.target.closest("a")) {
            menuButton.focus();
            setMenuOpen(false);
        }
    });
    mobileScreen.addEventListener("change", () => {
        if (!mobileScreen.matches) setMenuOpen(false);
        else if (mainNavigation.contains(document.activeElement)) setMenuOpen(true);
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