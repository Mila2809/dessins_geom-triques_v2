// Jour 15 - Objet invisible, seules les ombres sont visibles
window.createSketch = function (p) {
    const NP = 600;
    let t = 0;
    let lightX, lightY;

    p.setup = function () {
        p.createCanvas(NP, NP);
        lightX = NP / 2;
        lightY = NP / 2;
    };

    p.draw = function () {
        p.background(240, 235, 220);

        lightX = p.lerp(lightX, p.mouseX, 0.05);
        lightY = p.lerp(lightY, p.mouseY, 0.05);

        p.stroke(200, 195, 180);
        p.strokeWeight(0.5);
        for (let x = 0; x < NP; x += 40) p.line(x, 0, x, NP);
        for (let y = 0; y < NP; y += 40) p.line(0, y, NP, y);

        const objects = [
            { x: 200, y: 300, r: 40 },
            { x: 350, y: 200, r: 30 },
            { x: 450, y: 380, r: 55 },
            { x: 150, y: 180, r: 25 },
        ];

        objects.forEach(obj => {
            const dx = obj.x - lightX;
            const dy = obj.y - lightY;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const nx = dx / dist;
            const ny = dy / dist;

            const shadowLen = p.map(dist, 0, NP, 0.5, 3);
            const shadowX = obj.x + nx * obj.r * shadowLen * 2;
            const shadowY = obj.y + ny * obj.r * shadowLen * 2;

            p.noStroke();
            for (let s = 4; s >= 1; s--) {
                const alpha = p.map(s, 1, 4, 80, 15);
                p.fill(140, 130, 110, alpha);
                p.ellipse(
                    shadowX, shadowY,
                    obj.r * 2 * (1 + s * 0.3) * shadowLen,
                    obj.r * (0.5 + s * 0.1)
                );
            }

            p.fill(120, 110, 95, 60);
            p.ellipse(obj.x, obj.y + obj.r * 0.3, obj.r * 1.5, obj.r * 0.4);
        });

        p.noStroke();
        p.fill(255, 240, 180, 180);
        for (let r = 30; r > 5; r -= 5) {
            p.fill(255, 240, 180, p.map(r, 5, 30, 150, 10));
            p.circle(lightX, lightY, r);
        }
        p.fill(255, 220, 80);
        p.circle(lightX, lightY, 10);

        p.fill(100, 90, 80);
        p.noStroke();
        p.textSize(14);
        p.text("Bougez la souris — les objets sont invisibles", 20, NP - 20);

        t += 0.02;
    };
};