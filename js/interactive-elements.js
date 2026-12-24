const dialog = document.querySelector("#html-dialog");
const openDialogButton = document.querySelector("#open-dialog");
const closeDialogButton = document.querySelector("#close-dialog");
const template = document.querySelector("#lesson-card-template");

if (dialog && openDialogButton && closeDialogButton) {
    openDialogButton.addEventListener("click", () => dialog.showModal());
    closeDialogButton.addEventListener("click", () => dialog.close());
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