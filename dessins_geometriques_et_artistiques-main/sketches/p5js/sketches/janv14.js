// Jour 14 - Tout s'emboîte parfaitement
window.createSketch = function (p) {
    const NP = 600;
    let t = 0;

    p.setup = function () {
        p.createCanvas(NP, NP);
        p.colorMode(p.HSB);
        p.noStroke();
    };

    p.draw = function () {
        p.background(20, 10, 10);

        const size = 60;
        const cols = Math.ceil(NP / size) + 1;
        const rows = Math.ceil(NP / (size * 0.866)) + 1;

        for (let row = 0; row < rows; row++) {
            for (let col = 0; col < cols; col++) {
                const offset = row % 2 === 0 ? 0 : size / 2;
                const x = col * size + offset;
                const y = row * size * 0.866;

                const hue1 = (col * 15 + row * 20 + t * 30) % 360;
                p.fill(hue1, 70, 80);
                p.triangle(
                    x, y + size * 0.866,
                    x + size, y + size * 0.866,
                    x + size / 2, y
                );

                const hue2 = (hue1 + 180) % 360;
                p.fill(hue2, 60, 60);
                p.triangle(
                    x + size / 2, y + size * 0.866,
                    x + size * 1.5, y + size * 0.866,
                    x + size, y
                );
            }
        }

        p.fill(20, 10, 10, 0.3);
        for (let i = 0; i < 5; i++) {
            const r = 50 + i * 60 + Math.sin(t + i) * 20;
            p.fill((i * 60 + t * 20) % 360, 50, 30, 0.5);
            p.circle(NP / 2, NP / 2, r * 2);
        }

        t += 0.02;
    };
};