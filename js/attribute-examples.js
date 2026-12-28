const quantity = document.querySelector("#quantity-example");
const total = document.querySelector("#total-example");

if (quantity && total) {
    quantity.addEventListener("input", () => {
        total.value = String((quantity.valueAsNumber || 0) * 5);
    });
}

if (!customElements.get("learning-button")) {
    class LearningButton extends HTMLButtonElement { }
    try { customElements.define("learning-button", LearningButton, { extends: "button" }); } catch (error) {
        console.info("Customised built-in elements are not supported", error);
    }
}

const learningButton = document.querySelector("#learning-button-example");
const learningButtonFeedback = document.querySelector("#learning-button-feedback");
learningButton?.addEventListener("click", () => {
    if (learningButtonFeedback) learningButtonFeedback.textContent = "Custom button activated.";
});

const dialogTrigger = document.querySelector("#attribute-dialog-trigger");
const attributeDialog = document.querySelector("#attribute-dialog");
if (dialogTrigger && attributeDialog && !("commandForElement" in HTMLButtonElement.prototype)) {
    if (typeof attributeDialog.showModal === "function") {
        dialogTrigger.addEventListener("click", () => attributeDialog.showModal());
    } else {
        dialogTrigger.disabled = true;
    }
}

if (!customElements.get("learning-field")) {
    class LearningField extends HTMLElement {
        static formAssociated = true;
        constructor() {
            super();
            this.internals = this.attachInternals();
        }
        connectedCallback() {
            this.textContent = this.hasAttribute("readonly") ? "Read-only example" : "Editable example";
            this.internals.setFormValue("example");
        }
    }
    customElements.define("learning-field", LearningField);
}