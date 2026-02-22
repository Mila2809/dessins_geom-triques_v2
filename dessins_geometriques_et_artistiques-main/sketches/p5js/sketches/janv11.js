// Jour 11 - Quine : programme qui affiche son propre code
window.createSketch = function (p) {
    const NP = 600;
    let t = 0;

    const sourceLines = [
        "window.createSketch = function(p) {",
        "  let t = 0;",
        "  p.setup = function() {",
        "    p.createCanvas(600, 600);",
        "    p.background(10);",
        "  };",
        "  p.draw = function() {",
        "    p.background(10, 10, 20);",
        "    // Ce programme affiche...",
        "    // ... son propre code !",
        "    drawCode();",
        "    t += 0.02;",
        "  };",
        "  function drawCode() {",
        "    sourceLines.forEach((line, i) => {",
        "      p.text(line, 40, 40 + i * 18);",
        "    });",
        "  }",
        "}; // <- fin du sketch",
    ];

    p.setup = function () {
        p.createCanvas(NP, NP);
        p.textFont("monospace");
        p.textSize(13);
    };

    p.draw = function () {
        p.background(10, 10, 20);

        p.fill(20, 30, 15);
        p.noStroke();
        p.rect(20, 20, NP - 40, sourceLines.length * 18 + 20, 8);

        sourceLines.forEach((line, i) => {
            const highlight = Math.floor(t % sourceLines.length) === i;
            if (highlight) {
                p.fill(50, 80, 30);
                p.noStroke();
                p.rect(22, 28 + i * 18, NP - 44, 17);
            }

            if (line.includes("function") || line.includes("window")) {
                p.fill(100, 180, 255);
            } else if (line.includes("//")) {
                p.fill(100, 160, 80);
            } else if (line.includes("p.") ) {
                p.fill(255, 180, 100);
            } else {
                p.fill(220, 220, 220);
            }

            p.noStroke();
            p.text(line, 35, 42 + i * 18);
        });

        const cursorLine = Math.floor(t % sourceLines.length);
        if (Math.floor(t * 2) % 2 === 0) {
            p.fill(100, 255, 100);
            p.rect(35, 30 + cursorLine * 18, 7, 14);
        }

        p.fill(80, 200, 120);
        p.textSize(14);
        p.text("← Ce programme affiche son propre code source (Quine)", 35, NP - 30);
        p.textSize(13);

        t += 0.05;
    };
};