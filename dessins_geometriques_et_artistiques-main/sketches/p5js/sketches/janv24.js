// Jour 24 - Le cauchemar des perfectionnistes
window.createSketch = function (p) {
    const NP = 600;
    let t = 0;

    p.setup = function () {
        p.createCanvas(NP, NP);
        p.colorMode(p.HSB);
    };

    p.draw = function () {
        p.background(15, 5, 95);

        const gridSize = 60;
        const cols = NP / gridSize + 1;
        const rows = NP / gridSize + 1;

        for (let col = 0; col < cols; col++) {
            for (let row = 0; row < rows; row++) {
                const cx = col * gridSize;
                const cy = row * gridSize;

                const offX = Math.sin(col * 1.1 + t * 0.7) * 4;
                const offY = Math.cos(row * 0.9 + t * 0.5) * 3;

                const wobble = Math.sin(col * row * 0.1 + t) * 3;

                p.stroke((col * 12 + row * 8 + t * 10) % 360, 60, 30);
                p.strokeWeight(1 + Math.sin(t + col) * 0.5); 
                p.noFill();

                p.push();
                p.translate(cx + offX, cy + offY);
                p.rotate(wobble * 0.05);
                p.rect(2, 2, gridSize - 5 + offX, gridSize - 5 + offY); 
                p.pop();
            }
        }

        p.stroke(0, 0, 20);
        p.strokeWeight(2);
        p.noFill();
        p.beginShape();
        for (let a = 0; a < p.TWO_PI; a += 0.05) {
            const r = 100 + Math.sin(a * 7 + t) * 5 + Math.cos(a * 3) * 3;
            p.vertex(NP / 2 + Math.cos(a) * r, NP / 2 + Math.sin(a) * r);
        }
        p.endShape(p.CLOSE);

        p.stroke(0, 0, 20);
        p.strokeWeight(1.5);
        p.beginShape();
        for (let x = 0; x < NP; x += 10) {
            const y = NP / 2 + Math.sin(x * 0.05 + t * 2) * 8;
            p.vertex(x, y);
        }
        p.endShape();

        t += 0.02;
    };
};