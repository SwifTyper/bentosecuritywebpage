document.addEventListener("DOMContentLoaded", () => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
        return;
    }

    const layers = Array.from(document.querySelectorAll(".cloud-layer[data-depth]"));
    if (!layers.length) {
        return;
    }

    let ticking = false;
    let latestScrollY = 0;

    const updateLayers = () => {
        layers.forEach((layer) => {
            const depth = parseFloat(layer.getAttribute("data-depth")) || 0;
            const cloudBody = layer.querySelector(".cloud-body");
            if (!cloudBody) {
                return;
            }
            cloudBody.style.setProperty("--parallax", `${-latestScrollY * depth}px`);
        });
        ticking = false;
    };

    const onScroll = () => {
        latestScrollY = window.scrollY;
        if (!ticking) {
            window.requestAnimationFrame(updateLayers);
            ticking = true;
        }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
});
