const menuFeedback = document.querySelector("#menu-feedback");

document.querySelector("#example-save")?.addEventListener("click", () => {
    menuFeedback.textContent = "Save draft selected. This example does not save anything.";
});

document.querySelector("#example-preview")?.addEventListener("click", () => {
    menuFeedback.textContent = "Preview page selected. This is a demonstration.";
});