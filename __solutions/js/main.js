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
  let noiseBuffer;
  function noise(hz, length, delay = 0, end = hz) {
    if (!audio) return;
    if (!noiseBuffer) {
      noiseBuffer = audio.createBuffer(1, audio.sampleRate, audio.sampleRate);
      const samples = noiseBuffer.getChannelData(0);
      for (let i = 0; i < samples.length; i++)
        samples[i] = 2 * Math.random() - 1;
    }
    const source = audio.createBufferSource(),
      filter = audio.createBiquadFilter(),
      gain = audio.createGain(),
      t = audio.currentTime + delay;
    source.buffer = noiseBuffer;
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(hz, t);
    filter.frequency.exponentialRampToValueAtTime(end, t + length);
    gain.gain.setValueAtTime(0.42, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
    source.connect(filter).connect(gain).connect(audio.destination);
    source.start(t);
    source.stop(t + length);
  }
  G.sound = (name) => {
    if (!sound) return;
    switch (name) {
      case "tilt":
        tone(130, 0.8, "sawtooth", 0, 54);
        break;
      case "roar":
        noise(750, 0.95, 0, 90);
        tone(150, 0.86, "sawtooth", 0, 35);
        break;
      case "metal":
        noise(1800, 0.16);
        for (const f of [148, 413, 985]) tone(f, 0.4, "triangle");
        break;
      case "firework":
        noise(320, 0.75, 0, 60);
        tone(115, 0.6, "sine", 0, 32);
        for (let i = 0; i < 8; i++) noise(6200, 0.06, 0.12 + i * 0.045);
        break;
      case "spark":
        noise(5400, 0.13);
        noise(7200, 0.08, 0.07);
        break;
      case "combo":
        tone(390 * 2 ** (Math.min(24, G.combo) / 8), 0.34);
        break;
      case "gift":
      case "skill":
      case "save":
      case "victory": {
        const notes = {
          gift: [784, 988, 1175, 1568],
          skill: [659, 880, 1319],
          save: [523, 784, 1047, 1568],
          victory: [392, 523, 659, 784, 1047, 1319, 1568],
        }[name];
        notes.forEach((f, i) => {
          tone(f, 0.55, "sine", i * 0.075);
          tone(f / 2, 0.36, "triangle", i * 0.075);
        });
        break;
      }
      case "boost":
        noise(400, 0.58, 0, 6000);
        tone(300, 0.45, "triangle", 0, 1500);
        tone(1175, 0.35, "sine", 0.4);
        break;
      case "chute":
        tone(740, 0.28, "sine", 0, 330);
        break;
      case "flip":
        noise(3300, 0.05);
        tone(320, 0.085, "triangle", 0, 48);
        tone(1200, 0.025);
        break;
      case "launch":
        tone(90, 0.32, "triangle", 0, 510);
        break;
      case "snap":
        noise(2200, 0.14);
        tone(620, 0.12, "square", 0, 82);
        break;
      case "pop":
        noise(490, 0.1);
        tone(1765, 0.42);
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
  function beat() {
    setTimeout(beat, G.multi || G.frenzy || G.boss ? 205 : 250);
    if (!music || G.paused) return;
    const i = note++ % tune.length,
      k = tune[i];
    if (i % 2 === 0)
      tone(
        [131, 131, 131, 131, 175, 131, 147, 98][i >> 2] * (i % 4 ? 1.5 : 1),
        0.46,
        "triangle",
      );
    if (k !== null) tone(523 * 2 ** (k / 12), 0.4);
  }
  beat();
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
    const frameDt = Math.max(0, Math.min((now - last) / 1000, 0.05));
    acc += frameDt;
    last = now;
    while (acc >= G.dt) {
      G.step();
      acc -= G.dt;
    }
    G.tickFx(frameDt);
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
