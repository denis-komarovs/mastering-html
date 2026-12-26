const quantity = document.querySelector("#quantity-example");
const total = document.querySelector("#total-example");

if (quantity && total) {
    quantity.addEventListener("input", () => {
        total.value = String((quantity.valueAsNumber || 0) * 5);
    });
}

if (!customElements.get("learning-button")) {
    class LearningButton extends HTMLButtonElement {
        connectedCallback() {
            this.addEventListener("click", () => { this.textContent = "Custom button clicked"; });
        }
    }
    try { customElements.define("learning-button", LearningButton, { extends: "button" }); } catch (error) {
        console.info("Customised built-in elements are not supported", error);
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