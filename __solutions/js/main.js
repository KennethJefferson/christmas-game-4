((G) => {
  const el = (id) => document.getElementById(id);
  let audio,
    sound = true,
    music = false,
    note = 0;
  function unlock() {
    try {
      audio ??= new AudioContext();
      if (audio.state === "suspended") audio.resume();
    } catch {}
  }
  function tone(freq, length, type = "sine", delay = 0, end = freq) {
    if (!audio) return;
    const o = audio.createOscillator(),
      v = audio.createGain(),
      t = audio.currentTime + delay;
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    o.frequency.exponentialRampToValueAtTime(end, t + length);
    v.gain.setValueAtTime(0.105, t);
    v.gain.exponentialRampToValueAtTime(0.0001, t + length);
    o.connect(v).connect(audio.destination);
    o.start(t);
    o.stop(t + length);
  }
  G.sound = (name) => {
    if (!sound) return;
    switch (name) {
      case "boost":
        tone(300, 0.45, "triangle", 0, 1500);
        tone(1175, 0.35, "sine", 0.4);
        break;
      case "chute":
        tone(740, 0.28, "sine", 0, 330);
        break;
      case "flip":
        tone(320, 0.085, "triangle", 0, 48);
        tone(1200, 0.025);
        break;
      case "launch":
        tone(90, 0.32, "triangle", 0, 510);
        break;
      case "snap":
        tone(620, 0.12, "square", 0, 82);
        break;
      case "pop":
        tone(230, 0.2, "triangle", 0, 56);
        tone(880, 0.32);
        break;
      case "tick":
        tone(1300, 0.055);
        break;
      case "win":
        [523, 659, 784, 1047, 1319].forEach((f, i) =>
          tone(f, 0.7, "sine", i * 0.09),
        );
        break;
      default:
        tone(1047, 0.65);
        tone(1568, 0.48, "sine", 0.05);
    }
  };
  const tune = [
    4,
    4,
    4,
    null,
    4,
    4,
    4,
    null,
    4,
    7,
    0,
    2,
    4,
    null,
    null,
    null,
    5,
    5,
    5,
    5,
    5,
    4,
    4,
    4,
    4,
    2,
    2,
    4,
    2,
    null,
    7,
    null,
  ];
  setInterval(() => {
    if (!music || G.paused) return;
    const k = tune[note++ % tune.length];
    if (k !== null) tone(523 * 2 ** (k / 12), 0.4);
  }, 250);
  function labels() {
    el("sound").innerHTML = "Sound " + (sound ? "on" : "off") + "<kbd>M</kbd>";
    el("music").innerHTML = "Music " + (music ? "on" : "off") + "<kbd>N</kbd>";
  }
  labels();
  el("sound").onclick = () => press("KeyM");
  el("music").onclick = () => press("KeyN");
  const map = {
    KeyZ: 0,
    KeyA: 0,
    ArrowLeft: 0,
    Slash: 1,
    KeyD: 1,
    ArrowRight: 1,
    Space: "launch",
    ArrowDown: "launch",
  };
  function press(code) {
    unlock();
    if (code === "KeyM") {
      sound = !sound;
      labels();
    }
    if (code === "KeyN") {
      music = !music;
      labels();
    }
    if (code === "KeyR") {
      G.keys.clear();
      G.start();
    }
    if (
      ["KeyP", "Escape"].includes(code) &&
      !["title", "over"].includes(G.mode)
    ) {
      G.paused = !G.paused;
      G.keys.clear();
    }
    if (G.paused) return;
    if (code.startsWith("Shift") || code === "ArrowUp")
      G.nudge(code === "ShiftLeft" ? -1 : code === "ShiftRight" ? 1 : 0);
    const key = map[code];
    if (key === undefined) return;
    if (key === "launch" && ["title", "over"].includes(G.mode)) G.start();
    if (key !== "launch" && !G.tilt) G.sound("flip");
    G.keys.add(key);
  }
  function release(code) {
    const key = map[code];
    if (G.keys.delete(key) && key === "launch") G.launch();
  }
  addEventListener("keydown", (e) => {
    if (map[e.code] !== undefined || e.code === "ArrowUp") e.preventDefault();
    if (!e.repeat) press(e.code);
  });
  addEventListener("keyup", (e) => release(e.code));
  addEventListener("blur", () => {
    G.keys.clear();
    if (["play", "bonus"].includes(G.mode)) G.paused = true;
  });
  const pointers = new Map();
  el("table").onpointerdown = (e) => {
    const field = e.currentTarget;
    field.setPointerCapture(e.pointerId);
    const code = G.paused
      ? "KeyP"
      : ["title", "ready", "over"].includes(G.mode)
        ? "Space"
        : e.offsetX < field.clientWidth / 2
          ? "KeyZ"
          : "Slash";
    pointers.set(e.pointerId, code);
    press(code);
  };
  el("table").onlostpointercapture = (e) => {
    release(pointers.get(e.pointerId));
    pointers.delete(e.pointerId);
  };
  function display(id, value) {
    const node = el(id);
    if (node.textContent !== String(value)) node.textContent = value;
  }
  let last = performance.now(),
    acc = 0;
  function frame(now) {
    acc += Math.min((now - last) / 1000, 0.05);
    last = now;
    while (acc >= G.dt) {
      G.step();
      acc -= G.dt;
    }
    G.draw();
    display("score", String(G.score).padStart(6, "0"));
    display("best", Math.max(G.score, G.scores[0] || 0));
    display("ball", G.number + " / 3" + (G.extra ? " +1" : ""));
    display("deck", G.deck);
    display("bonus", G.base + " × " + G.mult);
    display("lock", G.multi ? "2× LIVE" : G.locks + " / 2");
    display("warning", G.tilt ? "TILT" : G.heat > 1.6 ? "DANGER" : "Nudge");
    el("heat").value = G.tilt ? 3 : G.heat;
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})(window.Pole);
