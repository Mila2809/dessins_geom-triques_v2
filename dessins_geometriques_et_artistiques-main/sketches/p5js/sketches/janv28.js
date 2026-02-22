// Jour 28 - Pas de bibliothèques, pas de canvas, uniquement HTML
window.createSketch = function (p) {
    const NP = 600;
    let canvas;
    let htmlContainer;
    let t = 0;
    let divs = [];

    p.setup = function () {
        canvas = p.createCanvas(1, 1);
        canvas.style("display", "none");

        htmlContainer = p.createDiv();
        htmlContainer.size(NP, NP);
        htmlContainer.style("background", "#0a0a14");
        htmlContainer.style("position", "relative");
        htmlContainer.style("overflow", "hidden");
        htmlContainer.style("font-family", "monospace");
        htmlContainer.parent("canvas-container");

        for (let i = 0; i < 30; i++) {
            const d = p.createDiv();
            const size = Math.floor(Math.random() * 60 + 20);
            const x = Math.floor(Math.random() * (NP - size));
            const y = Math.floor(Math.random() * (NP - size));
            const hue = Math.floor(Math.random() * 360);
            d.style("position", "absolute");
            d.style("width", size + "px");
            d.style("height", size + "px");
            d.style("left", x + "px");
            d.style("top", y + "px");
            d.style("background", `hsl(${hue}, 70%, 50%)`);
            d.style("opacity", "0.6");
            d.style("border-radius", Math.random() > 0.5 ? "50%" : "0");
            d.style("transition", "all 0.5s ease");
            d.parent(htmlContainer);
            divs.push({ el: d, x, y, size, hue, vx: Math.random() * 2 - 1, vy: Math.random() * 2 - 1 });
        }

        const title = p.createP("✦ HTML ONLY ✦<br><span style='font-size:14px;opacity:0.6'>Aucun canvas — uniquement des &lt;div&gt;</span>");
        title.style("position", "absolute");
        title.style("bottom", "20px");
        title.style("left", "0");
        title.style("width", "100%");
        title.style("text-align", "center");
        title.style("color", "#adf");
        title.style("font-size", "20px");
        title.style("font-family", "monospace");
        title.style("pointer-events", "none");
        title.parent(htmlContainer);

        p.frameRate(30);
    };

    p.draw = function () {
        divs.forEach(d => {
            d.x += d.vx;
            d.y += d.vy;
            if (d.x < 0 || d.x > NP - d.size) d.vx *= -1;
            if (d.y < 0 || d.y > NP - d.size) d.vy *= -1;
            d.hue = (d.hue + 0.5) % 360;
            d.el.style("left", d.x + "px");
            d.el.style("top", d.y + "px");
            d.el.style("background", `hsl(${d.hue}, 70%, 50%)`);
        });
        t += 0.02;
    };

    p.remove = function () {
        if (htmlContainer) htmlContainer.remove();
    };
};