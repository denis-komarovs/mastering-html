const dialog = document.querySelector("#html-dialog");
const openDialogButton = document.querySelector("#open-dialog");
const closeDialogButton = document.querySelector("#close-dialog");
const template = document.querySelector("#lesson-card-template");

if (dialog && openDialogButton && closeDialogButton) {
    if (typeof dialog.showModal === "function") openDialogButton.disabled = false;
    openDialogButton.addEventListener("click", () => dialog.showModal());
    closeDialogButton.addEventListener("click", () => dialog.close());
}

const popover = document.querySelector("#html-popover");
const openPopoverButton = document.querySelector("#open-popover");
const closePopoverButton = document.querySelector("#close-popover");

if (popover && openPopoverButton && closePopoverButton && !("showPopover" in HTMLElement.prototype)) {
    popover.hidden = true;
    openPopoverButton.setAttribute("aria-controls", popover.id);
    openPopoverButton.setAttribute("aria-expanded", "false");
    openPopoverButton.addEventListener("click", () => {
        popover.hidden = false;
        openPopoverButton.setAttribute("aria-expanded", "true");
        closePopoverButton.focus();
    });
    const closePopover = () => {
        popover.hidden = true;
        openPopoverButton.setAttribute("aria-expanded", "false");
        openPopoverButton.focus();
    };
    closePopoverButton.addEventListener("click", closePopover);
    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && !popover.hidden && !dialog?.open) closePopover();
    });
}

if (template && !customElements.get("lesson-card")) {
    class LessonCard extends HTMLElement {
        constructor() {
            super();
            const shadow = this.attachShadow({ mode: "open" });
            shadow.append(template.content.cloneNode(true));
        }
    }

    customElements.define("lesson-card", LessonCard);
}