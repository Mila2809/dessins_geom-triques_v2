// Jour 3 - Fibonacci pour toujours
window.createSketch = function (p) {
    const NP = 600;
    let angle = 0;

    const fib = [1, 1];
    for (let i = 2; i < 12; i++) {
        fib.push(fib[i - 1] + fib[i - 2]);
    }

    p.setup = function () {
        p.createCanvas(NP, NP);
        p.colorMode(p.HSB);
        p.noFill();
    };

    p.draw = function () {
        p.background(20, 20, 10);
        p.translate(NP / 2, NP / 2);
        p.rotate(angle);

        for (let i = 0; i < fib.length; i++) {
            const r = fib[i] * 4;
            const hue = (i * 30 + p.frameCount * 0.5) % 360;
            p.stroke(hue, 80, 90);
            p.strokeWeight(1.5);
            p.circle(0, 0, r * 2);
        }

        for (let i = 0; i < 80; i++) {
            const a = i * 137.5 * (Math.PI / 180);
            const r = Math.sqrt(i) * 18;
            const x = Math.cos(a) * r;
            const y = Math.sin(a) * r;
            p.stroke((i * 4 + p.frameCount) % 360, 80, 100);
            p.strokeWeight(4);
            p.point(x, y);
        }

        angle += 0.003;
    };
};