const picture = document.querySelector("#responsive-photo");

if (picture && window.matchMedia) {
    const image = picture.querySelector("img");
    const sources = [...picture.querySelectorAll("source[media][data-alt]")].map(source => ({
        query: window.matchMedia(source.media),
        description: source.dataset.alt
    }));

    if (image) {
        function updateDescription() {
            const selected = sources.find(source => source.query.matches);
            image.alt = selected ? selected.description : image.dataset.alt;
        }

        sources.forEach(source => source.query.addEventListener("change", updateDescription));
        updateDescription();
    }
}