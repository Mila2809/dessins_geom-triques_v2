// Jour 1 - Une couleur, une forme
window.createSketch = function (p) {
    const NP = 600;
    let hueVal = 0;

    p.setup = function () {
        p.createCanvas(NP, NP);
        p.colorMode(p.HSB);
        p.noStroke();
    };

    p.draw = function () {
        p.background(hueVal, 60, 15);
        p.translate(NP / 2, NP / 2);

        const size = 200 + Math.sin(p.frameCount * 0.02) * 50;

        p.fill(hueVal, 80, 90);
        p.ellipse(0, 0, size, size);

        hueVal = (hueVal + 0.3) % 360;
    };
};