window.Pole = (() => {
  const rails = [],
    flips = [],
    pops = [],
    drops = [],
    lanes = [],
    dt = 1 / 600;
  const G = {
    camera: 0,
    deck: "UPPER",
    rails,
    flips,
    pops,
    drops,
    lanes,
    dt,
    keys: new Set(),
    scores: [],
    time: 0,
  };
  try {
    const list = JSON.parse(localStorage.getItem("pole-scores"));
    if (Array.isArray(list))
      G.scores = list.filter(Number.isSafeInteger).slice(0, 5);
  } catch (_) {}
  function rail(x, y, X, Y, r = 5, type = "rail") {
    const line = { x, y, X, Y, r, type, flash: 0 };
    rails.push(line);
    return line;
  }
  let last = [458, 239];
  for (let i = 1; i <= 60; i++) {
    const a = (i * Math.PI) / 60,
      next = [240 + 218 * Math.cos(a), 239 - 218 * Math.sin(a)];
    rail(...last, ...next, 5, "arch");
    last = next;
  }
  rail(458, 239, 458, 1486);
  rail(426, 205, 426, 1486);
  rail(22, 239, 22, 1486);

  rail(426, 205, 352, 149, 4, "guide");
  for (let i = 0; i < 5; i++)
    rail(120 + i * 50, 112, 120 + i * 50, 157, 4, "post");
  for (const [x, y] of [
    [156, 235],
    [292, 235],
    [224, 327],
  ])
    pops.push(rail(x, y, x, y, 31, "pop"));
  rail(27, 289, 77, 333, 7, "lock");
  for (const [x, y] of [
    [168, 911],
    [300, 963],
    [204, 1068],
  ])
    pops.push(rail(x, y, x, y, 28, "pop"));
  rail(89, 891, 89, 1032, 5, "ramp");
  rail(89, 1032, 117, 1082, 5, "ramp");
  for (let i = 0; i < 3; i++)
    drops.push(
      rail(375 + 14 * i, 1008 + 36 * i, 386 + 14 * i, 1036 + 36 * i, 6, "drop"),
    );
  for (const offset of [0, 700]) buildFlippers(offset);
  function buildFlippers(offset) {
    for (const side of [1, -1]) {
      const mirror = (x) => (side === 1 ? x : 448 - x);
      const add = (x, y, X, Y, r, t) =>
        rail(mirror(x), y + offset, mirror(X), Y + offset, r, t);
      add(56, 548, 56, 699);
      add(23, 480, 48, 499);
      add(56, 638, 112, 678);
      add(95, 526, 95, 601, 6, "rubber");
      add(95, 601, 153, 631, 6, "rubber");
      add(153, 631, 95, 526, 7, "sling");
      flips.push(
        Object.assign(add(112, 678, 112, 678, 10, "flip"), {
          side,
          angle: 0.4,
        }),
      );
    }
  }
  function ball(x = 442, y = 1405, vx = 0, vy = 0) {
    return { x, y, vx, vy, trail: [] };
  }
  function serve() {
    Object.assign(G, {
      camera: 700,
      fireworks: -1,
      skill: Math.floor(Math.random() * 4),
      save: 0,
      combo: 0,
      chain: 0,
      frenzy: 0,
      gifts: [],
      boss: null,
      sparks: [],
      rings: [],
      banner: "",
      notice: 0,
      shake: 0,
      effects: [],
      deck: "UPPER",
      resetBank: 0,
      balls: [ball()],
      mode: "ready",
      tilt: false,
      heat: 0,
      charge: 0,
      base: 0,
      mult: 1,
      locks: 0,
      spin: 0,
      multi: false,
    });
    lanes.fill(false, 0);
    for (const d of drops) d.down = false;
  }
  function start() {
    Object.assign(G, {
      score: 0,
      number: 1,
      extra: 0,
      earned: false,
      hits: 0,
      jackpots: 0,
      effects: [],
      angle: 0,
      paused: false,
    });
    lanes.length = 4;
    serve();
  }
  start();
  G.mode = "title";
  G.camera = 0;
  G.aim = () => 295 - 50 * Math.min(3, Math.floor(G.charge * 4));
  function launch() {
    if (G.mode !== "ready" || G.paused) return;
    G.balls[0].feed = G.aim();
    G.balls[0].vy = -1500 - G.charge * 100;
    G.mode = "play";
    G.save = 8;
    G.charge = 0;
    G.sound("launch");
  }
  function burst(x, y, label, color = "#ffda69") {
    if (G.effects.length >= 16) G.effects.shift();
    G.effects.push({ x, y, label, color, life: 0.75 });
  }
  function award(n, x, y, label) {
    if (G.tilt) return;
    const points = n * (G.multi ? 2 : 1);
    G.score += points;
    G.base += 50;
    burst(x, y, label || "+" + points);
  }
  function announce(label) {
    G.banner = label;
    G.notice = 1.25;
  }
  function impact(x, y, color, angle, count = 14) {
    if (G.rings.length >= 16) G.rings.shift();
    G.rings.push({ x, y, color, life: 0.32 });
    const overflow = G.sparks.length + count - 120;
    if (overflow > 0) G.sparks.splice(0, overflow);
    for (let i = 0; i < count; i++) {
      const a =
        angle === undefined
          ? (i * 2 * Math.PI) / count
          : angle + (Math.random() - 0.5) * 2.7;
      const speed = 110 + Math.random() * 330;
      G.sparks.push({
        x,
        y,
        color,
        vx: Math.cos(a) * speed,
        vy: Math.sin(a) * speed - 50,
        life: 0.24 + Math.random() * 0.38,
      });
    }
  }
  function celebrate(label) {
    announce(label);
    G.shake = 0.24;
    G.fireworks = G.time;
    G.sound("firework");
    ["#ff487c", "#67fff5", "#ffdb54"].forEach((color, i) =>
      impact(
        82 + i * 150,
        G.camera + 165 + Math.random() * 300,
        color,
        undefined,
        36,
      ),
    );
  }
  function frenzy() {
    if (G.frenzy) return;
    G.frenzy = 15;
    G.gifts = [
      [
        [100, 394],
        [138, 1010],
      ],
      [
        [224, 409],
        [236, 839],
      ],
      [
        [344, 379],
        [324, 1095],
      ],
    ];
    announce("GIFT FRENZY!");
    G.sound("gift");
  }
  function chain() {
    if (G.tilt) return;
    G.combo++;
    G.chain = 2.5;
    if (G.combo > 1) {
      G.sound("combo");
      if (!G.notice || G.banner.startsWith("COMBO"))
        announce("COMBO ×" + G.combo);
    }
    if (G.combo === 6) frenzy();
  }
  function arcadeHit(b) {
    if (G.frenzy) {
      const i = G.gifts.findIndex((pair) =>
        pair.some(([x, y]) => Math.hypot(b.x - x, b.y - y) < 29),
      );
      if (i >= 0) {
        const points = [0, 5000, 3000, 1500][G.gifts.length];
        G.gifts.splice(i, 1);
        G.score += points;
        burst(b.x, b.y, "+" + points);
        impact(b.x, b.y, "#ff699c", undefined, 32);
        G.sound("gift");
        G.sound("firework");
        if (!G.gifts.length) {
          G.frenzy = 0;
          G.score += 10000;
          G.jackpots++;
          celebrate("FRENZY CLEAR +10,000");
          G.sound("win");
        }
      }
    }
    if (G.boss) collide(b, G.boss);
  }
  function nudge(dir) {
    if (G.mode !== "play" || G.tilt || G.paused) return;
    G.heat += 1.1;
    G.shake = 0.14;
    G.sound("launch");
    for (const b of G.balls) {
      b.vx += dir * 132;
      b.vy -= 125;
    }
    if (G.heat >= 3) {
      G.tilt = true;
      G.sound("tilt");
      G.save = 0;
    }
    burst(
      224,
      G.camera + 490,
      G.tilt ? "TILT" : G.heat > 1.6 ? "DANGER" : "NUDGE",
      "#ff6870",
    );
  }
  function hit(s, b) {
    s.flash = 0.13;
    if (G.tilt) return;
    if (s.type === "post") return;
    G.shake = Math.max(G.shake, 0.075);
    impact(
      b.x,
      b.y,
      s.type === "boss" ? "#95ecff" : "#ffcd54",
      Math.atan2(b.vy, b.vx),
    );
    if (["pop", "drop", "sling", "lock"].includes(s.type)) chain();
    switch (s.type) {
      case "boss":
        G.shake = 0.17;
        G.sound("metal");
        if (--s.hp === 0) {
          G.boss = null;
          G.score += 15000;
          burst(b.x, b.y, "+15,000");
          celebrate("BOSS DEFEATED +15,000");
          G.sound("victory");
        }
        break;
      case "pop":
        G.hits++;
        G.sound("pop");
        award(500 * G.combo, s.x, s.y);
        break;
      case "sling":
        G.sound("snap");
        award(250 * G.combo, b.x, b.y);
        break;
      case "drop":
        s.down = true;
        G.sound("bell");
        award(750 * G.combo, b.x, b.y);
        if (drops.every((d) => d.down)) {
          G.resetBank = 1.6;
          if (!G.boss) {
            G.boss = {
              type: "boss",
              hp: 5,
              left: 30,
              x: 224,
              X: 224,
              y: 1160,
              Y: 1160,
              r: 32,
              flash: 0,
            };
            announce("KRAMPUS BOSS!");
            G.sound("roar");
          }
          G.mult++;
          if (!G.earned) {
            G.earned = true;
            G.extra++;
            burst(224, 1010, "EXTRA BALL!");
          } else burst(224, 1010, G.mult + "× BONUS");
        }
        break;
      case "lock":
        if (G.multi) {
          G.jackpots++;
          celebrate("SUPER JACKPOT!");
          award(5000, 106, 316, "JACKPOT!");
          G.sound("win");
        } else if (++G.locks === 2) {
          G.locks = 0;
          G.multi = true;
          G.save = 8;
          announce("MULTIBALL!");
          G.sound("win");
          G.balls.push(ball(180, 85, -20, 220), ball(280, 85, 20, 220));
          award(1000, 224, 445, "MULTIBALL!");
        } else {
          award(1000, 105, 310, "LOCK 1 / 2");
          G.sound("bell");
        }
        break;
    }
  }
  // The nearest point on the rotating capsule moves at omega times its lever arm.
  function collide(b, s) {
    if (s.down) return;
    const dx = s.X - s.x,
      dy = s.Y - s.y;
    const t = Math.max(
      0,
      Math.min(
        1,
        ((b.x - s.x) * dx + (b.y - s.y) * dy) / (dx * dx + dy * dy || 1),
      ),
    );
    const x = b.x - s.x - t * dx,
      y = b.y - s.y - t * dy,
      r = 9 + s.r;
    if (x * x + y * y >= r * r) return;
    const dist = Math.hypot(x, y) || 0.001,
      nx = x / dist,
      ny = y / dist;
    b.x += nx * (r - dist);
    b.y += ny * (r - dist);
    const surface = (s.omega || 0) * t * (dx * ny - dy * nx);
    const v = b.vx * nx + b.vy * ny - surface;
    if (v >= 0) return;
    const active = !s.flash && !G.tilt;
    const kick = active
      ? { boss: 460, pop: 570, sling: 490, lock: 440, drop: 260 }[s.type] || 0
      : 0;
    const bounce = s.type === "arch" ? 0.12 : s.type === "flip" ? 0.48 : 0.69;
    const impulse = Math.max(kick, -v * bounce) - v;
    b.vx += nx * impulse;
    b.vy += ny * impulse;
    if (active && s.type === "flip" && surface > 350) {
      s.flash = 0.1;
      impact(b.x, b.y, "#6efaff", Math.atan2(b.vy, b.vx));
      G.sound("spark");
    }
    if (active && (kick || s.type === "post")) hit(s, b);
  }
  function move(b) {
    // On the elevated return, the ball passes above the loft hardware.
    if (b.ramp) {
      b.y -= 1120 * dt;
      b.x += (56 - b.x) * 12 * dt;
      if (b.y <= 413) {
        b.ramp = false;
        b.vx = 640;
        b.vy = -460;
        burst(191, 417, "UPPER DECK!", "#49ffdd");
      }
      return;
    }
    const old = b.y;
    b.vy += 780 * dt;
    const scale = Math.min(0.99994, 1600 / Math.hypot(b.vx, b.vy));
    b.vx *= scale;
    b.vy *= scale;
    b.x += b.vx * dt;
    b.y += b.vy * dt;
    // The spring gate lets launches through and kicks returning balls up the arch.
    if (old < 193 && b.y >= 193 && b.x > 426) {
      b.y = 192.9;
      b.vy = -480;
      b.vx = -380;
    }
    // The magnetic lane selector catches the launch above the rollover bank.
    if (b.feed && b.x <= b.feed && b.y < 110) {
      b.vx = 0;
      b.vy = 180;
      b.feed = 0;
    }
    for (const s of rails) collide(b, s);
    if (b.x < 426) {
      if (old < 760 && b.y >= 760) {
        // Slow the fall and guide outlane drops away from the village walls.
        b.vy = Math.min(380, b.vy);
        b.vx = (224 - b.x) * 1.5;
        burst(224, 828, "LOWER DECK", "#aff4ff");
        G.sound("chute");
      } else if (old >= 760 && b.y < 760) {
        // The drop chute opens downwards only.
        b.y = 760;
        b.vy *= -0.6;
      }
      if (old >= 991 && b.y < 991 && b.x < 89) {
        b.ramp = true;
        chain();
        if (!G.tilt) award(400 * G.combo, b.x, b.y);
        impact(b.x, b.y, "#49ffdd", -Math.PI / 2, 30);
        G.sound("boost");
      }
    }
    if (G.tilt) return;
    if (
      (old - 135) * (b.y - 135) <= 0 &&
      old !== b.y &&
      b.x > 120 &&
      b.x < 320
    ) {
      const i = Math.floor((b.x - 120) / 50);
      if (i === G.skill) {
        G.score += 2500;
        announce("SKILL SHOT! +2,500");
        impact(b.x, b.y, "#ffdc45");
        G.sound("skill");
      }
      G.skill = -1;
      lanes[i] = true;
      G.sound("bell");
      award(300, b.x, 130);
      if (lanes.every(Boolean)) {
        lanes.fill(false);
        frenzy();
        G.mult++;
        burst(224, 200, G.mult + "× BONUS");
      }
    }
    arcadeHit(b);
    if ((old - 243) * (b.y - 243) < 0 && Math.abs(b.x - 376) < 30) G.spin = 1.3;
  }
  function tickFx(dt) {
    if (G.paused) return;
    // Compact in spawn order so the next burst evicts the oldest sparks.
    let live = 0;
    for (const p of G.sparks) {
      if ((p.life -= dt) <= 0) continue;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= 1 - 2 * dt;
      p.vy += (620 - 2 * p.vy) * dt;
      G.sparks[live++] = p;
    }
    G.sparks.length = live;
    for (const list of [G.rings, G.effects]) {
      for (const p of list) p.life -= dt;
      while (list[0]?.life <= 0) list.shift();
    }
  }
  function step() {
    if (G.paused) return;
    G.time += dt;
    G.shake = Math.max(0, (G.shake || 0) - dt);
    for (const s of rails) s.flash = Math.max(0, s.flash - dt);
    for (const f of flips) {
      const up = G.keys.has(f.side === 1 ? 0 : 1) && !G.tilt;
      const prev = f.angle;
      f.angle = Math.max(-0.49, Math.min(0.4, prev + (up ? -16 : 10) * dt));
      f.omega = (f.side * (f.angle - prev)) / dt;
      f.X = f.x + f.side * 94 * Math.cos(f.angle);
      f.Y = f.y + 94 * Math.sin(f.angle);
    }
    if (G.mode === "bonus") {
      if ((G.wait -= dt) <= 0) {
        if (G.extra) {
          G.extra--;
          serve();
        } else if (G.number < 3) {
          G.number++;
          serve();
        } else {
          G.mode = "over";
          G.scores = [...G.scores, G.score].sort((a, b) => b - a).slice(0, 5);
          try {
            localStorage.setItem("pole-scores", JSON.stringify(G.scores));
          } catch (_) {}
        }
      }
      return;
    }
    if (G.mode === "ready" && G.keys.has("launch")) {
      G.charge = Math.min(1, G.charge + dt);
      G.balls[0].y = 1405 + 38 * G.charge;
    }
    if (G.mode !== "play") return;
    for (const key of ["notice", "save", "chain", "frenzy"])
      G[key] = Math.max(0, G[key] - dt);
    if (!G.chain) G.combo = 0;
    if (!G.frenzy) G.gifts.length = 0;
    const boss = G.boss;
    if (boss) {
      boss.flash = Math.max(0, boss.flash - dt);
      boss.x = boss.X = 224 + 86 * Math.sin((30 - boss.left) * 2);
      if ((boss.left -= dt) <= 0) G.boss = null;
    }
    G.heat = Math.max(0, G.heat - 0.32 * dt);
    if (G.resetBank > 0 && (G.resetBank -= dt) <= 0)
      for (const d of drops) d.down = false;
    if (G.spin > 0 && !G.tilt) {
      const old = G.angle;
      G.angle += G.spin * dt * 40;
      G.spin -= dt;
      if (Math.floor(old / 4) !== Math.floor(G.angle / 4)) {
        G.sound("tick");
        G.score += G.multi ? 200 : 100;
      }
    }
    for (const b of G.balls) move(b);
    for (let i = 0; i < G.balls.length; i++)
      for (const a of G.balls.slice(i + 1)) {
        const b = G.balls[i],
          d = Math.hypot(a.x - b.x, a.y - b.y);
        if (a.ramp || b.ramp || d >= 18 || !d) continue;
        const x = (a.x - b.x) / d,
          y = (a.y - b.y) / d,
          v = Math.max(0, (b.vx - a.vx) * x + (b.vy - a.vy) * y);
        for (const c of [a, b]) {
          const sign = c === a ? 1 : -1;
          c.x += (sign * x * (18 - d)) / 2;
          c.y += (sign * y * (18 - d)) / 2;
          c.vx += sign * x * v;
          c.vy += sign * y * v;
        }
      }
    if (G.save)
      for (const b of G.balls)
        if (b.y >= 1500) {
          impact(b.x, 1440, "#49ffdd", -Math.PI / 2, 32);
          Object.assign(b, ball(442, 1405, 0, -1580), { feed: G.aim() });
          G.sound("save");
          announce("BALL SAVED!");
        }
    G.balls = G.balls.filter((b) => b.y < 1500);
    if (G.balls.length) {
      const lowest = G.balls.reduce((a, b) => (a.y > b.y ? a : b));
      G.deck = lowest.y >= 760 && lowest.x < 426 ? "LOWER" : "UPPER";
      const target = Math.max(0, Math.min(700, (lowest.y - 555) * 1.65));
      G.camera += (target - G.camera) * 12 * dt;
    }
    G.multi = G.balls.length > 1;
    if (!G.balls.length) {
      G.mode = "bonus";
      G.frenzy = G.notice = G.combo = 0;
      G.gifts = [];
      G.boss = null;
      G.wait = 2;
      G.score += G.tilt ? 0 : G.base * G.mult;
      G.sound("bell");
    }
  }
  return Object.assign(G, { start, launch, nudge, step, tickFx });
})();
