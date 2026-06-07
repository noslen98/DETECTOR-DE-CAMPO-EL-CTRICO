const distance = document.getElementById("distance");
const distanceValue = document.getElementById("distanceValue");
const meterFill = document.getElementById("meterFill");
const deltaValue = document.getElementById("deltaValue");
const outputValue = document.getElementById("outputValue");

const stateLabel = document.getElementById("stateLabel");
const stateName = document.getElementById("stateName");
const stateDesc = document.getElementById("stateDesc");

const buzzer = document.getElementById("buzzer");
const soundBtn = document.getElementById("soundBtn");
const soundWave = document.getElementById("soundWave");

const rigTrack = document.getElementById("rigTrack");
const antennaEl = document.getElementById("antennaEl");
const proximityLine = document.getElementById("proximityLine");
const handIcon = document.getElementById("handIcon");
const rigDistance = document.getElementById("rigDistance");
const rigField = document.getElementById("rigField");

const blueDot = document.querySelectorAll(".blue");
const greenDot = document.querySelectorAll(".green");
const redDot = document.querySelectorAll(".red");

const box0 = document.getElementById("box0");
const box1 = document.getElementById("box1");
const box2 = document.getElementById("box2");

const exampleTitle = document.getElementById("exampleTitle");
const exampleText = document.getElementById("exampleText");
const exampleList = document.getElementById("exampleList");
const exampleVisual = document.getElementById("exampleVisual");
const exampleControls = document.getElementById("exampleControls");

const examples = {
  celular: {
    title: "Pantalla táctil capacitiva",
    text: "El dedo cambia el campo eléctrico en la superficie del panel.",
    items: [
      "Se detecta una variación del campo eléctrico.",
      "El contacto genera una respuesta inmediata.",
      "Es la misma idea básica que usa tu proyecto."
    ],
    controls: `
      <button class="small-btn" data-action="touch">Tocar pantalla</button>
      <button class="small-btn" data-action="clear">Limpiar</button>
    `,
    visual: `
      <div class="screen" id="screenDemo">
        <div class="finger" id="fingerDemo" style="display:none;"></div>
        <div class="touch-point" id="touchPointDemo" style="display:none;"></div>
      </div>
    `
  },
  puerta: {
    title: "Puerta automática",
    text: "Un sensor detecta la cercanía y abre la puerta sin contacto físico.",
    items: [
      "Detecta proximidad sin tocar.",
      "Activa una acción automática.",
      "Se usa en tiendas, bancos y edificios."
    ],
    controls: `
      <button class="small-btn" data-action="approach">Acercarse</button>
      <button class="small-btn" data-action="open">Abrir</button>
      <button class="small-btn" data-action="close">Cerrar</button>
    `,
    visual: `
      <div style="position:relative;">
        <div class="door-wrap">
          <div class="door left" id="doorLeft"></div>
          <div class="door right" id="doorRight"></div>
        </div>
        <div class="person" id="personDemo"></div>
      </div>
    `
  },
  boton: {
    title: "Botón táctil",
    text: "El toque en la superficie activa una función sin mecanismo mecánico.",
    items: [
      "No necesita una pieza mecánica.",
      "Es más moderno y fácil de limpiar.",
      "Se usa en ascensores, cocinas y paneles."
    ],
    controls: `
      <button class="small-btn" data-action="press">Pulsar</button>
      <button class="small-btn" data-action="release">Soltar</button>
    `,
    visual: `
      <div class="button-device">
        <div class="cap-button" id="capButton">Tocar</div>
      </div>
    `
  },
  nivel: {
    title: "Sensor de nivel de líquido",
    text: "Detecta cambios capacitivos para saber si un tanque está vacío, medio o lleno.",
    items: [
      "Mide la presencia de líquido o material.",
      "Sirve en tanques y procesos industriales.",
      "Aplica el mismo principio eléctrico."
    ],
    controls: `
      <button class="small-btn" data-action="low">Bajo</button>
      <button class="small-btn" data-action="mid">Medio</button>
      <button class="small-btn" data-action="high">Alto</button>
    `,
    visual: `
      <div class="tank">
        <div class="tank-fill" id="tankFill"></div>
      </div>
    `
  },
  industria: {
    title: "Aplicación industrial",
    text: "Los sensores capacitivos detectan presencia y ayudan a automatizar procesos.",
    items: [
      "Automatización industrial.",
      "Control de presencia en línea de producción.",
      "Reduce errores y mejora eficiencia."
    ],
    controls: `
      <button class="small-btn" data-action="factory1">Pieza 1</button>
      <button class="small-btn" data-action="factory2">Pieza 2</button>
      <button class="small-btn" data-action="factory3">Pieza 3</button>
    `,
    visual: `
      <div class="factory" id="factoryDemo">
        <div class="factory-box" style="background:#3b82f6;"></div>
        <div class="factory-box" style="background:#22c55e;"></div>
        <div class="factory-box" style="background:#ef4444;"></div>
      </div>
    `
  }
};

let selectedExample = "celular";

// --- Sonido real del buzzer (Web Audio API), igual a tone() del firmware ---
let audioCtx = null;
let oscillator = null;
let gainNode = null;
let soundEnabled = false;

function ensureAudio() {
  if (audioCtx) return;
  audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  oscillator = audioCtx.createOscillator();
  gainNode = audioCtx.createGain();
  oscillator.type = "square";
  oscillator.frequency.value = 600;
  gainNode.gain.value = 0;
  oscillator.connect(gainNode).connect(audioCtx.destination);
  oscillator.start();
}

function setBuzzerTone(freqHz) {
  if (!soundEnabled || !audioCtx) return;
  const now = audioCtx.currentTime;
  if (freqHz > 0) {
    oscillator.frequency.setTargetAtTime(freqHz, now, 0.01);
    gainNode.gain.setTargetAtTime(0.05, now, 0.03);
    soundWave.classList.add("playing");
  } else {
    gainNode.gain.setTargetAtTime(0, now, 0.05);
    soundWave.classList.remove("playing");
  }
}

soundBtn.addEventListener("click", () => {
  soundEnabled = !soundEnabled;

  if (soundEnabled) {
    ensureAudio();
    audioCtx.resume();
    soundBtn.textContent = "🔊 Sonido del buzzer activado";
    soundBtn.classList.add("active");
  } else {
    soundBtn.textContent = "🔇 Activar sonido del buzzer";
    soundBtn.classList.remove("active");
    soundWave.classList.remove("playing");
    if (gainNode && audioCtx) {
      gainNode.gain.setTargetAtTime(0, audioCtx.currentTime, 0.05);
    }
  }

  updateSimulator();
});

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

// Modela la perturbación δ como una capacitancia parásita que crece de forma
// inversa al cuadrado de la distancia (Ec. 2 del informe: E ∝ 1/r²).
function deltaFromDistance(cm) {
  const k = 39450;
  const offset = 38.8;
  const raw = k / Math.pow(cm + offset, 2);
  return clamp(Math.round(raw), 0, 60);
}

// Máquina de estados con histéresis — misma lógica que loop() en el firmware
// (líneas 55-64 del Listing 1): el estado solo cambia al cruzar el umbral
// de subida o de bajada, nunca por el valor "crudo" de la distancia.
let simState = 0;

function nextState(state, delta) {
  if (state === 0) {
    if (delta >= 5) return 1;
  } else if (state === 1) {
    if (delta < 4) return 0;
    if (delta >= 18) return 2;
  } else if (state === 2) {
    if (delta < 12) return 1;
  }
  return state;
}

const RIG_ANTENNA_PCT = 84;
const RIG_NEAR_PCT = 78;
const RIG_FAR_PCT = 12;

function cmToHandPct(cm) {
  return RIG_NEAR_PCT - (cm / 100) * (RIG_NEAR_PCT - RIG_FAR_PCT);
}

function handPctToCm(pct) {
  const clamped = clamp(pct, RIG_FAR_PCT, RIG_NEAR_PCT);
  return clamp(Math.round(((RIG_NEAR_PCT - clamped) / (RIG_NEAR_PCT - RIG_FAR_PCT)) * 100), 0, 100);
}

function updateProximityRig(cm, delta, state) {
  const handPct = cmToHandPct(cm);

  handIcon.style.left = `${handPct}%`;
  proximityLine.style.left = `${handPct + 3}%`;
  proximityLine.style.width = `${Math.max(RIG_ANTENNA_PCT - handPct - 5, 2)}%`;

  rigTrack.style.setProperty("--field-glow", (delta / 60).toFixed(2));

  const fieldWords = { 0: "débil", 1: "medio", 2: "máximo · contacto" };
  rigDistance.textContent = `${cm} cm`;
  rigField.textContent = fieldWords[state];
}

// --- Arrastrar la mano directamente sobre la antena (interacción "real") ---
let dragging = false;

function pointerToCm(clientX) {
  const rect = rigTrack.getBoundingClientRect();
  const pct = ((clientX - rect.left) / rect.width) * 100;
  return handPctToCm(pct);
}

function handleDragMove(e) {
  if (!dragging) return;
  distance.value = pointerToCm(e.clientX);
  updateSimulator();
}

handIcon.addEventListener("pointerdown", e => {
  dragging = true;
  handIcon.classList.add("dragging");
  handIcon.setPointerCapture(e.pointerId);
  handleDragMove(e);
});
handIcon.addEventListener("pointermove", handleDragMove);
handIcon.addEventListener("pointerup", e => {
  dragging = false;
  handIcon.classList.remove("dragging");
  handIcon.releasePointerCapture(e.pointerId);
});
handIcon.addEventListener("pointercancel", () => {
  dragging = false;
  handIcon.classList.remove("dragging");
});

rigTrack.addEventListener("pointerdown", e => {
  if (e.target === handIcon || handIcon.contains(e.target)) return;
  distance.value = pointerToCm(e.clientX);
  updateSimulator();
});

function updateSimulator() {
  const cm = Number(distance.value);
  const delta = deltaFromDistance(cm);

  simState = nextState(simState, delta);
  const state = simState;

  const labels = {
    0: { name: "Campo débil", desc: "Objeto lejos del sensor. La señal se mantiene estable.", out: "Sin sonido" },
    1: { name: "Campo medio", desc: "Objeto cerca del sensor. Se activa la respuesta intermedia.", out: "600 Hz" },
    2: { name: "Campo alto", desc: "Objeto muy cerca o en contacto. La respuesta es máxima.", out: "1500 Hz" }
  };

  distanceValue.textContent = `${cm} cm`;
  deltaValue.textContent = delta;
  outputValue.textContent = labels[state].out;

  meterFill.style.width = `${100 - cm}%`;
  stateLabel.textContent = `Estado ${state}`;
  stateName.textContent = labels[state].name;
  stateDesc.textContent = labels[state].desc;

  blueDot.forEach(el => el.classList.toggle("active", state === 0));
  greenDot.forEach(el => el.classList.toggle("active", state === 1));
  redDot.forEach(el => el.classList.toggle("active", state === 2));

  box0.classList.toggle("active", state === 0);
  box1.classList.toggle("active", state === 1);
  box2.classList.toggle("active", state === 2);

  buzzer.classList.toggle("active", state !== 0);

  const toneByState = { 0: 0, 1: 600, 2: 1500 };
  setBuzzerTone(toneByState[state]);

  updateProximityRig(cm, delta, state);
}

function renderExample(key) {
  selectedExample = key;
  const data = examples[key];

  exampleTitle.textContent = data.title;
  exampleText.textContent = data.text;
  exampleList.innerHTML = data.items.map(item => `<li>${item}</li>`).join("");
  exampleControls.innerHTML = data.controls;
  exampleVisual.innerHTML = data.visual;

  document.querySelectorAll(".tab").forEach(t => t.classList.toggle("active", t.dataset.example === key));

  wireExampleEvents();
}

function wireExampleEvents() {
  const actions = exampleControls.querySelectorAll("[data-action]");

  actions.forEach(btn => {
    btn.addEventListener("click", () => {
      const action = btn.dataset.action;

      if (selectedExample === "celular") {
        const finger = document.getElementById("fingerDemo");
        const touchPoint = document.getElementById("touchPointDemo");
        if (action === "touch") {
          finger.style.display = "block";
          touchPoint.style.display = "block";
        }
        if (action === "clear") {
          finger.style.display = "none";
          touchPoint.style.display = "none";
        }
      }

      if (selectedExample === "puerta") {
        const left = document.getElementById("doorLeft");
        const right = document.getElementById("doorRight");
        const person = document.getElementById("personDemo");
        if (action === "approach" || action === "open") {
          left.classList.add("open");
          right.classList.add("open");
          person.style.bottom = "55px";
        }
        if (action === "close") {
          left.classList.remove("open");
          right.classList.remove("open");
          person.style.bottom = "18px";
        }
      }

      if (selectedExample === "boton") {
        const capButton = document.getElementById("capButton");
        if (action === "press") capButton.classList.add("on");
        if (action === "release") capButton.classList.remove("on");
      }

      if (selectedExample === "nivel") {
        const tankFill = document.getElementById("tankFill");
        if (action === "low") tankFill.style.height = "20%";
        if (action === "mid") tankFill.style.height = "55%";
        if (action === "high") tankFill.style.height = "85%";
      }

      if (selectedExample === "industria") {
        const factory = document.getElementById("factoryDemo");
        const boxes = factory.querySelectorAll(".factory-box");
        boxes.forEach((box, index) => {
          box.style.transform = action === `factory${index + 1}` ? "scale(1.2)" : "scale(1)";
          box.style.boxShadow = action === `factory${index + 1}` ? "0 0 20px rgba(255,255,255,.15)" : "none";
        });
      }
    });
  });
}

distance.addEventListener("input", updateSimulator);

document.querySelectorAll("[data-scroll]").forEach(btn => {
  btn.addEventListener("click", () => {
    const target = document.getElementById(btn.dataset.scroll);
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

document.querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", () => {
    renderExample(tab.dataset.example);
  });
});

renderExample("celular");
updateSimulator();