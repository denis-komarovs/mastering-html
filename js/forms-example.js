const form = document.querySelector("#contact-example");
const submitButton = document.querySelector("#contact-submit");
const phone = document.querySelector("#phone");
const feedback = document.querySelector("#contact-feedback");

if (form && submitButton && phone && feedback) {
    function updatePhoneRequirement() {
        phone.required = form.querySelector('input[name="contact-method"]:checked')?.value === "phone";
    }

    form.addEventListener("change", updatePhoneRequirement);
    form.addEventListener("submit", event => {
        event.preventDefault();
        feedback.textContent = "Practice form completed. No message was sent.";
    });
    form.addEventListener("reset", () => {
        phone.required = false;
        feedback.textContent = "";
    });
    updatePhoneRequirement();
    submitButton.disabled = false;
}