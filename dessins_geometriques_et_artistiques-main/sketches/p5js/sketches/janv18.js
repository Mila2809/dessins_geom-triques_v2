// Jour 18 - Chemin inattendu
window.createSketch = function (p) {
    const NP = 600;
    let x, y, angle;
    let trail = [];
    let t = 0;

    p.setup = function () {
        p.createCanvas(NP, NP);
        p.colorMode(p.HSB);
        x = NP / 2;
        y = NP / 2;
        angle = 0;
    };

    p.draw = function () {
        p.background(15, 10, 10, 0.08);

        const noiseVal = p.noise(x * 0.005, y * 0.005, t * 0.3);
        angle += p.map(noiseVal, 0, 1, -0.15, 0.15);

        if (p.frameCount % 60 === 0) {
            angle += p.HALF_PI * (Math.random() > 0.5 ? 1 : -1);
        }

        const speed = 3;
        const nx = x + Math.cos(angle) * speed;
        const ny = y + Math.sin(angle) * speed;

        if (nx < 0 || nx > NP) angle = Math.PI - angle;
        if (ny < 0 || ny > NP) angle = -angle;

        x = (nx + NP) % NP;
        y = (ny + NP) % NP;

        trail.push({ x, y, t: p.frameCount });

        const hue = (p.frameCount * 0.5) % 360;
        p.stroke(hue, 80, 90);
        p.strokeWeight(2);
        p.noFill();

        if (trail.length > 1) {
            const last = trail[trail.length - 2];
            p.line(last.x, last.y, x, y);
        }

        p.fill(hue, 50, 100);
        p.noStroke();
        p.circle(x, y, 8);

        if (trail.length > 2000) trail.shift();

        t += 0.01;
    };
};