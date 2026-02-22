// Jour 17 - Groupe de papier peint (symétrie p4 - carreaux rotatifs)
window.createSketch = function (p) {
    const NP = 600;
    let t = 0;

    function drawTile(size) {
        p.push();
        p.colorMode(p.HSB);

        const hue = (t * 20) % 360;

        p.noStroke();
        p.fill(hue, 70, 80);
        p.ellipse(0, 0, size * 0.5, size * 0.5);

        p.fill((hue + 120) % 360, 70, 80);
        p.ellipse(size / 2, size / 2, size * 0.5, size * 0.5);

        p.fill((hue + 240) % 360, 60, 70);
        p.rect(size * 0.15, size * 0.15, size * 0.3, size * 0.3);

        p.stroke(hue, 50, 50);
        p.strokeWeight(1);
        p.noFill();
        p.rect(0, 0, size, size);

        p.pop();
    }

    p.setup = function () {
        p.createCanvas(NP, NP);
    };

    p.draw = function () {
        p.background(20);
        const tileSize = 60;
        const cols = Math.ceil(NP / tileSize) + 1;
        const rows = Math.ceil(NP / tileSize) + 1;

        for (let col = 0; col < cols; col++) {
            for (let row = 0; row < rows; row++) {
                p.push();
                p.translate(col * tileSize, row * tileSize);

                const rot = ((col + row) % 4) * p.HALF_PI;
                p.rotate(rot);
                drawTile(tileSize);
                p.pop();
            }
        }

        t += 0.03;
    };
};