((G) => {
  const table = document.querySelector("#table"),
    bgCache = document.createElement("canvas"),
    land = document.querySelector("#land");
  const screen = table.getContext("2d");
  let c = screen;
  const gold = "#ffce60",
    red = "#f93451",
    mint = "#49ffdd",
    cream = "#fff4cf",
    ink = "#06162e";
  function resize() {
    const d = Math.min(devicePixelRatio || 1, 2),
      w = innerWidth,
      h = innerHeight;
    land.width = w * d;
    land.height = h * d;
    const l = land.getContext("2d");
    l.scale(d, d);
    const sky = l.createLinearGradient(0, 0, 0, h);
    ["#050e28", "#163d63", "#397889", "#092743"].forEach((v, i) =>
      sky.addColorStop(i / 3, v),
    );
    l.fillStyle = sky;
    l.fillRect(0, 0, w, h);
    let seed = 177;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let j = 0; j < 3; j++) {
      l.fillStyle = ["#184361", "#0c2a46", "#06182f"][j];
      for (let x = -50; x < w + 100; x += 12) {
        const y = h * (0.74 + j * 0.13 + 0.05 * Math.sin(x / 120)),
          size = h * (0.04 + random() ** 3 * 0.25);
        l.fillRect(x - 15, y, 32, h);
        for (let k = 0; k < 5; k++) {
          const top = y - size + k * size * 0.17,
            r = size * (0.08 + k * 0.035);
          l.beginPath();
          l.moveTo(x, top);
          l.lineTo(x - r, top + size * 0.43);
          l.lineTo(x + r, top + size * 0.43);
          l.fill();
        }
      }
    }
    for (let i = 0; i < (w * h) / 2300; i++) {
      const x = random() * w,
        y = random() * h,
        r = random() ** 4 * 2 + 0.45;
      l.fillStyle = "rgba(227,252,255," + (0.22 + random() * 0.72) + ")";
      l.beginPath();
      l.arc(x, y, r, 0, 7);
      l.fill();
      if (i % 19 === 0) {
        l.fillRect(x - 5, y, 10, 1);
        l.fillRect(x, y - 5, 1, 10);
      }
    }
    table.width = table.clientWidth * d;
    table.height = table.clientHeight * d;
    c.setTransform(table.width / 480, 0, 0, table.height / 800, 0, 0);
    bgCache.width = 480 * d;
    bgCache.height = 1500 * d;
    c = bgCache.getContext("2d");
    c.scale(bgCache.width / 480, bgCache.height / 1500);
    c.lineCap = "round";
    backdrop();
    c = screen;
  }
  resize();
  addEventListener("resize", resize);
  function box(x, y, w, h, r, color) {
    c.fillStyle = color;
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    c.fill();
  }
  function dot(x, y, r, color) {
    c.fillStyle = color;
    c.beginPath();
    c.arc(x, y, r, 0, 7);
    c.fill();
  }
  function line(x, y, X, Y, w, color) {
    c.strokeStyle = color;
    c.lineWidth = w;
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(X, Y);
    c.stroke();
  }
  function text(str, x, y, size, color = cream) {
    c.fillStyle = color;
    c.font = "900 " + size + "px Trebuchet MS, sans-serif";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(str, x, y);
  }
  function halo(x, y, r, color) {
    c.globalAlpha = 0.12;
    dot(x, y, r + 8, color);
    c.globalAlpha = 0.24;
    dot(x, y, r + 4, color);
    c.globalAlpha = 1;
  }
  function haloBox(x, y, w, h, r, color, intensity = 1) {
    c.globalAlpha = 0.12 * intensity;
    box(x - 7, y - 7, w + 14, h + 14, r + 7, color);
    c.globalAlpha = 0.24 * intensity;
    box(x - 3, y - 3, w + 6, h + 6, r + 3, color);
    c.globalAlpha = 1;
  }
  function star(x, y, r, color) {
    c.fillStyle = color;
    c.beginPath();
    for (let i = 0; i < 10; i++) {
      let a = (i * Math.PI) / 5,
        R = i % 2 ? r * 0.48 : r;
      c.lineTo(x + Math.sin(a) * R, y - Math.cos(a) * R);
    }
    c.fill();
  }
  function orb(x, y, r, colors) {
    const g = c.createRadialGradient(x - r * 0.34, y - r * 0.5, 0, x, y, r);
    colors.forEach((v, i) => g.addColorStop(i / (colors.length - 1), v));
    dot(x, y, r, g);
  }
  function backdrop() {
    box(3, 4, 474, 1492, 48, "#071227");
    box(6, 7, 468, 1486, 46, gold);
    box(9, 10, 462, 1480, 44, "#9d183d");
    box(15, 16, 450, 1468, 40, ink);
    const bg = c.createLinearGradient(0, 20, 0, 1480);
    [
      "#142449",
      "#116074",
      "#073e51",
      "#182356",
      "#405999",
      "#291b54",
      "#111638",
    ].forEach((v, i) => bg.addColorStop(i / 6, v));
    box(23, 24, 434, 1450, [210, 210, 24, 24], bg);
    box(427, 205, 30, 1259, 9, "#081932");
    for (let i = 0; i < 320; i++) {
      const x = 35 + ((i * 179) % 380),
        y = 151 + ((i * i * 173 + i * 9) % 1250);
      if (i % 8) dot(x, y, (i % 3) * 0.47 + 0.4, "#abf7ff77");
      else text("✦", x, y, 13, "#9ff8fd88");
    }
    for (const x of [34, 446]) {
      dot(x, 37, 13, gold);
      dot(x, 37, 11, red);
      text("❄", x, 37, 19);
    }
    line(429, 196, 454, 196, 3, gold);
    // Snowy fir and strings of lights
    for (let i = 0; i < 4; i++) {
      const y = 396 + i * 31,
        w = 38 + i * 15;
      for (const [offset, col] of [
        [6, ink],
        [0, "#96ece0"],
        [-6, "#087567"],
      ]) {
        c.beginPath();
        c.moveTo(224, y - 35 + offset);
        c.lineTo(224 - w, y + 23 + offset);
        c.quadraticCurveTo(224, y + 46 + offset, 224 + w, y + 23 + offset);
        c.fillStyle = col;
        c.fill();
      }
      for (let j = -2; j <= 2; j++)
        dot(
          224 + j * w * 0.34,
          y + 17 - j * j * 2,
          4,
          [red, gold, mint][(i + j + 3) % 3],
        );
    }
    halo(224, 376, 12, gold);
    star(224, 376, 15, gold);
    box(119, 442, 210, 44, 12, gold);
    box(122, 445, 204, 38, 10, "#b61539");
    text("NORTH POLE", 224, 465, 24);
    for (const offset of [0, 700]) {
      c.save();
      c.translate(0, offset);
      slings();
      c.restore();
    }
    scenery();
  }
  function slings() {
    for (const x of [120, 328]) {
      const s = x === 120 ? 1 : -1;
      line(x - 25 * s, 526, x + 33 * s, 631, 9, red);
      c.beginPath();
      c.moveTo(x - 25 * s, 526);
      c.lineTo(x - 25 * s, 601);
      c.lineTo(x + 33 * s, 631);
      c.fillStyle = "#ae183d";
      c.fill();
    }
  }
  function scenery() {
    box(32, 274, 41, 42, 3, "#aa2443");
    for (let i = 0; i < 3; i++)
      line(33, 285 + i * 10, 71, 285 + i * 10, 2, "#662039");
    box(27, 268, 51, 10, 4, cream);
    text("LOCK", 54, 256, 13, gold);
    text("WORKSHOP LOFT", 224, 507, 13, cream);
    // Snow-covered roofs and lit windows behind the village sign.
    for (let i = 0; i < 7; i++) {
      const x = 98 + 42 * i,
        y = 1148 - [0, 23, 8, 34, 13, 26, 3][i];
      box(x - 20, y, 40, 60, 3, i % 2 ? "#833558" : "#234573");
      line(x - 21, y, x, y - 16, 6, cream);
      line(x, y - 16, x + 21, y, 6, cream);
      for (const dx of [-9, 9]) {
        haloBox(x + dx - 4, y + 7, 8, 12, 2, gold);
        box(x + dx - 4, y + 7, 8, 12, 2, gold);
      }
    }
  }
  function field() {
    for (let i = 0; i < 25; i++) {
      const a = (Math.PI * (i + 0.5)) / 25,
        x = 240 + 198 * Math.cos(a),
        y = 239 - 198 * Math.sin(a);
      const col = led(i);
      halo(x, y, 4, col);
      dot(x, y, (Math.floor(G.time * 6) + i) % 4 ? 3 : 5, col);
    }
    for (let i = 0; i < 4; i++) {
      const x = 145 + 50 * i,
        on = i === G.skill || G.lanes[i] || G.mode === "title" || G.multi;
      box(x - 17, 109, 34, 52, 16, on ? gold : "#356075");
      box(
        x - 15,
        111,
        30,
        48,
        15,
        i === G.skill && Math.sin(G.time * 10) > 0
          ? "#e09900"
          : on
            ? "#bb203e"
            : ink,
      );
      text("XMAS"[i], x, 136, 22, on ? cream : "#94aabd");
    }

    for (const x of [69, 370]) {
      for (let i = 0; i < 3; i++)
        text(
          "▲",
          x,
          445 - i * 24,
          19,
          Math.floor(G.time * 4) % 3 === i ? cream : "#28a399",
        );
    }
    c.save();
    c.translate(376, 243);
    c.rotate(G.angle + G.time * 0.5);
    halo(0, 0, 17, gold);
    star(0, 0, 22, gold);
    star(0, 0, 12, cream);
    c.restore();
    text("SPIN", 376, 275, 11);
    for (let i = 0; i < 5; i++) {
      dot(152 + i * 36, 563, 14, ink);
      text(
        i + 1 + "×",
        152 + i * 36,
        564,
        14,
        G.mult >= i + 1 ? gold : "#56778d",
      );
    }
    text(
      G.multi ? "DOUBLE SCORE" : G.tilt ? "TILT" : "★   BONUS   ★",
      224,
      597,
      15,
      G.tilt ? red : cream,
    );
    for (const x of [39, 409]) text("▼", x, 662, 14, red);
    village();
    c.save();
    c.translate(0, 700);
    if (G.save) {
      haloBox(167, 727, 114, 24, 12, mint, 1 + 0.5 * Math.sin(G.time * 10));
      box(167, 727, 114, 24, 12, mint);
      text("BALL SAVE " + Math.ceil(G.save), 224, 739, 14, ink);
    } else text("DRAIN", 224, 764, 13, "#809eb2");
    const y =
      G.balls[0]?.x > 432 && G.mode !== "play" ? G.balls[0].y - 700 + 11 : 716;
    for (let i = 0; i < 12; i++)
      line(
        434,
        y + (i * (765 - y)) / 12,
        450,
        y + ((i + 1) * (765 - y)) / 12,
        3,
        "#aecee2",
      );
    line(434, y, 450, y, 7, red);
    for (let i = 0; i < 15; i++)
      box(435, 659 - i * 18, 14, 11, 3, i < 15 * G.charge ? gold : "#16526a");
    for (let i = 0; i < 3; i++) text("▲", 442, 325 - i * 30, 16, mint);
    c.restore();
  }
  function village() {
    for (const x of [39, 224, 409]) {
      for (let i = 0; i < 3; i++)
        text(
          "▼",
          x,
          739 + i * 17,
          14,
          Math.floor(G.time * 5) % 3 === i ? cream : "#6394cc",
        );
    }
    for (const x of [39, 409]) text("▼", x, 1362, 14, red);
    if (!G.boss) {
      box(68, 1165, 312, 49, 22, "#a9f5ff");
      box(71, 1168, 306, 43, 21, "#302058");
      text("❄  SNOWY VILLAGE  ❄", 224, 1190, 21);
    }
    text("CANDY", 375, 993, 13, gold);
    if (G.mode === "ready") {
      text("▼", G.aim(), 1239, 15, gold);
      for (let i = 0; i < 4; i++) {
        const x = 145 + 50 * i;
        text("XMAS"[i], x, 1266, 21, G.aim() === x ? gold : cream);
      }
    } else text("★   " + G.mult + "× BONUS   ★", 224, 1271, 16, gold);
    box(30, 878, 52, 169, 22, "#083859");
    halo(56, 973 - 23 * (Math.floor(G.time * 6) % 4), 10, mint);
    for (let i = 0; i < 4; i++)
      text(
        "▲",
        56,
        973 - 23 * i,
        20,
        Math.floor(G.time * 6) % 4 === i ? cream : mint,
      );
    text("UPPER", 56, 998, 13, mint);
  }
  function hardware(s) {
    const { x, y, X, Y, r, type } = s;
    const col =
      s.flash || (G.multi && Math.sin(G.time * 18) > 0) ? cream : mint;
    if (type === "pop") {
      const color =
          y > 760
            ? x === 300
              ? "#ff69bd"
              : "#67ccff"
            : x === 156
              ? red
              : x === 292
                ? mint
                : gold,
        R = s.flash ? 27 : r;
      box(x - 9, y - 40, 18, 16, 4, gold);
      halo(x, y, R + 2, color);
      dot(x, y, R + 2, cream);
      dot(x, y, R, ink);
      orb(x, y, R - 4, [cream, color, color, "#401431"]);
      text(y > 760 ? "★" : "❄", x, y + 2, 31);
      return;
    }
    if (s.down) {
      line(x, y, X, Y, 5, ink);
      return;
    }
    const striped = ["sling", "drop", "lock"].includes(type);
    const flip = type === "flip";
    if (type !== "arch") line(x, y + 3, X, Y + 3, r * 2 + 4, ink);
    line(x, y, X, Y, r * 2, striped ? red : flip ? gold : "#247793");
    if (striped) {
      c.lineCap = "butt";
      c.setLineDash([8, 8]);
      line(x, y, X, Y, r * 2, cream);
      c.setLineDash([]);
      c.lineCap = "round";
    } else line(x, y, X, Y, r * 2 - 5, flip ? red : col);
    if (flip) {
      dot(x, y, 6, cream);
      dot(x, y, 3, ink);
    }
  }
  function led(i) {
    const chase = i + Math.floor(G.time * 12);
    if (G.heat > 1.6 || G.tilt)
      return Math.sin(G.time * 8) > 0 ? red : "#a51431";
    if (G.multi || G.frenzy || G.boss)
      return chase % 6 === 0
        ? cream
        : "hsl(" + ((chase * 21) % 360) + " 100% 65%)";
    if (G.combo > 1) return chase % 4 ? gold : cream;
    return [red, gold, mint, gold][i % 4];
  }
  function arcade() {
    for (let i = 0; i < 63; i++) {
      const y = 244 + i * 20;
      if (y < G.camera - 8 || y > G.camera + 808) continue;
      for (const x of [12, 468]) {
        const col = led(i);
        halo(x, y, 4, col);
        dot(x, y, 3.6 + Math.sin(i + G.time * 6), col);
        dot(x, y, 1.3, cream);
      }
    }
    for (const pair of G.gifts)
      for (const [x, y] of pair) {
        c.save();
        c.translate(x, y);
        c.rotate(0.09 * Math.sin(G.time * 6 + x));
        haloBox(-18, -15, 36, 32, 5, "#ff468a");
        box(-18, -15, 36, 32, 5, cream);
        box(-16, -13, 32, 28, 4, "#d91650");
        for (const side of [-1, 1]) {
          dot(side * 7, -19, 7, gold);
          dot(side * 7, -19, 3, red);
        }
        box(-19, -11, 38, 7, 2, gold);
        box(-4, -14, 8, 29, 1, gold);
        star(19, -18, 5 + 2 * Math.sin(G.time * 8), cream);
        c.restore();
      }
    if (G.boss) {
      const { x, y, hp, flash } = G.boss;
      c.save();
      c.translate(x, y);
      halo(0, 0, 34, "#57efff");
      dot(0, 0, 34, flash ? cream : mint);
      orb(0, 0, 31, [flash ? cream : "#936cff", "#332060", ink]);
      for (const d of [-1, 1]) {
        c.save();
        c.scale(d, 1);
        c.fillStyle = "#bdffff";
        c.beginPath();
        c.moveTo(13, -21);
        c.quadraticCurveTo(42, -14, 31, -50);
        c.lineTo(23, -31);
        c.fill();
        line(6, -1, 21, -9, 7, red);
        line(7, -2, 18, -8, 3, gold);
        line(10, 12, 7, 20, 4, cream);
        c.restore();
      }
      line(-12, 10, 12, 10, 4, cream);
      box(-44, -66, 88, 14, 5, ink);
      for (let i = 0; i < 5; i++)
        box(-40 + i * 16, -63, 14, 8, 2, i < hp ? red : "#324468");
      c.restore();
    }
  }
  function marquee() {
    let title = "★  NORTH POLE ARCADE  ★";
    if (G.mode === "ready")
      title = "SKILL SHOT   •   AIM FOR " + "XMAS"[G.skill];
    if (G.mode === "play") {
      const modes = [];
      if (G.frenzy)
        modes.push(
          "GIFTS " + (3 - G.gifts.length) + "/3 " + Math.ceil(G.frenzy) + "s",
        );
      if (G.boss)
        modes.push(
          "KRAMPUS " + G.boss.hp + "/5 " + Math.ceil(G.boss.left) + "s",
        );
      title = G.tilt
        ? "TILT"
        : G.notice
          ? G.banner
          : modes.join("   ") ||
            (G.combo > 1
              ? "COMBO ×" + G.combo
              : G.multi
                ? "MULTIBALL!"
                : G.skill >= 0
                  ? "SKILL SHOT   •   " + "XMAS"[G.skill]
                  : "★  " +
                    (G.deck === "LOWER" ? "SNOWY VILLAGE" : "WORKSHOP LOFT") +
                    "  ★");
    }
    box(73, 1, 334, 32, 10, "#b87139");
    box(75, 3, 330, 28, 8, "#190d1e");
    haloBox(82, 9, 316, 16, 5, "#ff6800", 1 + 0.4 * Math.sin(G.time * 7));
    text(title, 240, 17, title.length > 26 ? 15 : 18, gold);
    c.fillStyle = "#16070c66";
    for (let x = 78; x < 403; x += 3) c.fillRect(x, 5, 0.8, 24);
    for (let y = 5; y < 30; y += 3) c.fillRect(78, y, 324, 0.7);
  }
  function overlay() {
    const title = G.mode === "title",
      end = G.mode === "over",
      bonus = G.mode === "bonus";
    if (!G.paused && !title && !end && !bonus) return;
    const h = G.paused ? 102 : end ? 342 : bonus ? 124 : 78,
      y = title ? 535 : 397 - h / 2;
    box(69, y, 310, h, 19, gold);
    box(72, y + 3, 304, h - 6, 16, title ? "#ac1235" : ink);
    text(
      G.paused
        ? "PAUSED"
        : title
          ? "★  HOLD SPACE  ★"
          : end
            ? "FINAL SCORE"
            : G.tilt
              ? "TILT"
              : "BALL BONUS",
      224,
      y + 27,
      24,
    );
    text(
      G.paused
        ? "P TO RESUME"
        : title
          ? "Release to launch"
          : end
            ? G.score
            : G.tilt
              ? "No bonus"
              : G.base + " × " + G.mult + " = " + G.base * G.mult,
      224,
      y + 55,
      end ? 26 : 17,
      cream,
    );
    if (G.paused) return;
    if (bonus)
      text(
        G.extra ? "EXTRA BALL" : G.number === 3 ? "GAME OVER" : "NEXT BALL",
        224,
        y + 94,
        16,
        gold,
      );
    if (end) {
      text(G.hits + " pops   •   " + G.jackpots + " jackpots", 224, y + 88, 16);
      text("HIGH SCORES", 224, y + 127, 18, gold);
      G.scores.forEach((n, i) =>
        text(i + 1 + ".     " + n, 224, y + 156 + i * 26, 17),
      );
      text("SPACE TO PLAY AGAIN", 224, y + 307, 18, mint);
    }
  }
  let lastShow = -1;
  G.draw = () => {
    if (G.fireworks !== lastShow) {
      lastShow = G.fireworks;
      if (lastShow >= 0)
        for (let i = 0; i < 6; i++) {
          const rocket = document.createElement("div");
          rocket.className = "firework";
          rocket.style.left = (i % 2 ? 86 : 14) + Math.random() * 12 - 6 + "vw";
          rocket.style.top = 14 + i * 13 + "vh";
          rocket.style.color = [mint, gold, red][i % 3];
          rocket.style.animationDelay = i * 0.095 + "s";
          rocket.onanimationend = () => rocket.remove();
          document.body.append(rocket);
        }
    }
    c.clearRect(0, 0, 480, 800);
    c.save();
    c.lineCap = "round";
    if (G.shake) c.translate(Math.sin(G.time * 140) * 3, 2);
    const scaleY = bgCache.height / 1500;
    c.drawImage(bgCache, 0, G.camera * scaleY, bgCache.width, 800 * scaleY,
      0, 0, 480, 800);
    c.translate(0, -G.camera);
    field();
    G.rails.forEach(hardware);
    arcade();
    c.save();
    c.globalCompositeOperation = "lighter";
    for (const p of G.rings) {
      c.globalAlpha = p.life * 2;
      c.strokeStyle = p.color;
      c.lineWidth = 2;
      c.beginPath();
      c.arc(p.x, p.y, 10 + (0.32 - p.life) * 220, 0, Math.PI * 2);
      c.stroke();
    }
    for (const p of G.sparks) {
      if (p.y < G.camera - 40 || p.y > G.camera + 840) continue;
      const alpha = Math.min(1, p.life * 4),
        x = p.x - p.vx * 0.034,
        y = p.y - p.vy * 0.034;
      c.globalAlpha = alpha * 0.28;
      line(p.x, p.y, x, y, 5, p.color);
      c.globalAlpha = alpha;
      line(p.x, p.y, x, y, 2, p.color);
    }
    c.restore();
    for (const b of G.balls) {
      if (!G.paused) {
        b.trail.push([b.x, b.y]);
        if (b.trail.length > 9) b.trail.shift();
      }
      if (
        G.combo > 1 ||
        G.frenzy ||
        G.boss ||
        G.multi ||
        Math.hypot(b.vx, b.vy) > 440
      )
        b.trail.forEach(([x, y], i) =>
          dot(x, y, i, G.combo > 1 ? "#ff902988" : "#53eeff88"),
        );
      dot(b.x, b.y + 2, 10, ink);
      orb(b.x, b.y, 9, ["white", "#c4efff", "#364b76", "#efffff"]);
      if (Math.sin(G.time * 9) > 0.35) star(b.x - 4, b.y - 5, 5, cream);
    }
    for (const { x, y, life, color, label } of G.effects) {
      c.globalAlpha = Math.min(1, life * 4);
      for (let i = 0; i < 11; i++)
        dot(
          x + Math.cos(i * 4) * 80 * (0.75 - life),
          y + Math.sin(i * 4) * 80 * (0.75 - life),
          2,
          color,
        );
      const tx = Math.max(98, Math.min(x, 350)), ty = y - 66 + life * 60;
      text(label, tx, ty + 2, 19, ink);
      text(label, tx, ty, 19, color);
      c.globalAlpha = 1;
    }
    c.restore();
    c.save();
    if (innerWidth / innerHeight <= 1.1)
      text("BALL " + G.number + "    •    " + G.score, 224, 779, 18, gold);
    if (G.shake > 0.12) box(0, 0, 480, 800, 0, "#ffffff15");
    marquee();
    overlay();
    c.restore();
  };
})(window.Pole);
