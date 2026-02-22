// Jour 31 - Journée GLSL (shaders simulés avec p5.js pixel par pixel)
window.createSketch = function (p) {
    const NP = 600;
    let t = 0;
    let pg; 

    function shaderColor(x, y, time) {
        const uv_x = (x / NP) * 2 - 1;
        const uv_y = (y / NP) * 2 - 1;

        const len = Math.sqrt(uv_x * uv_x + uv_y * uv_y);

        const v1 = Math.sin(uv_x * 6 + time);
        const v2 = Math.sin(uv_y * 6 + time * 0.7);
        const v3 = Math.sin((uv_x + uv_y) * 4 + time * 1.3);
        const v4 = Math.sin(len * 8 - time * 2);

        const plasma = (v1 + v2 + v3 + v4) / 4;

        const hue = (plasma * 180 + 180) % 360;
        const sat = 0.8;
        const bri = 0.5 + plasma * 0.5;

        const h = hue / 60;
        const i = Math.floor(h);
        const f = h - i;
        const q = bri * (1 - sat * f);
        const t2 = bri * (1 - sat * (1 - f));
        let r, g, b;
        switch (i % 6) {
            case 0: r = bri; g = t2; b = bri * (1 - sat); break;
            case 1: r = q; g = bri; b = bri * (1 - sat); break;
            case 2: r = bri * (1 - sat); g = bri; b = t2; break;
            case 3: r = bri * (1 - sat); g = q; b = bri; break;
            case 4: r = t2; g = bri * (1 - sat); b = bri; break;
            default: r = bri; g = bri * (1 - sat); b = q;
        }
        return [r * 255, g * 255, b * 255];
    }

    p.setup = function () {
        p.createCanvas(NP, NP);
        pg = p.createGraphics(NP, NP);
        p.frameRate(20); 
    };

    p.draw = function () {
        pg.loadPixels();
        const step = 3; 

        for (let x = 0; x < NP; x += step) {
            for (let y = 0; y < NP; y += step) {
                const [r, g, b] = shaderColor(x, y, t);

                for (let dx = 0; dx < step; dx++) {
                    for (let dy = 0; dy < step; dy++) {
                        const idx = 4 * ((y + dy) * NP + (x + dx));
                        pg.pixels[idx] = r;
                        pg.pixels[idx + 1] = g;
                        pg.pixels[idx + 2] = b;
                        pg.pixels[idx + 3] = 255;
                    }
                }
            }
        }

        pg.updatePixels();
        p.image(pg, 0, 0);

        p.fill(255, 255, 255, 180);
        p.noStroke();
        p.textSize(14);
        p.textAlign(p.LEFT);
        p.text("GLSL Plasma — simulé pixel par pixel", 15, NP - 15);

        t += 0.04;
    };
};