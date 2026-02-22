// Jour 25 - Géométrie organique
window.createSketch = function (p) {
    const NP = 600;
    let t = 0;

    p.setup = function () {
        p.createCanvas(NP, NP);
        p.colorMode(p.HSB);
        p.noStroke();
    };

    p.draw = function () {
        p.background(20, 30, 10);

        const size = 45;
        const cols = 10;
        const rows = 10;

        for (let col = 0; col < cols; col++) {
            for (let row = 0; row < rows; row++) {
                const offset = row % 2 === 0 ? 0 : size * 0.866;
                const cx = col * size * 1.732 + offset + 50;
                const cy = row * size * 1.5 - 30;

                const dist = Math.sqrt((cx - NP / 2) ** 2 + (cy - NP / 2) ** 2);
                const grow = Math.sin(dist * 0.01 - t * 2) * 0.3 + 0.7;
                const r = size * 0.45 * grow;

                const hue = (dist * 0.3 + t * 30 + col * 5) % 360;

                p.fill(hue, 70, 60);
                p.beginShape();
                for (let a = 0; a < 6; a++) {
                    const angle = (a / 6) * p.TWO_PI;
                    const wobble = 1 + Math.sin(angle * 2 + t + dist * 0.02) * 0.1;
                    const px = cx + Math.cos(angle) * r * wobble;
                    const py = cy + Math.sin(angle) * r * wobble;
                    p.vertex(px, py);
                }
                p.endShape(p.CLOSE);

                p.fill(hue, 40, 90);
                p.circle(cx, cy, r * 0.4);
            }
        }

        t += 0.025;
    };
};