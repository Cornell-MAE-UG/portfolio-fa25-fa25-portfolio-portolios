import { airStiffness, bumpDuration, roadHeight, runDuration, solveSuspension, timeStep } from "./quarter-car-model.js";

const colors = {
  ink: "#27334c",
  muted: "#506077",
  grid: "#e1e7f0",
  axis: "#9dacbf",
  coil: "#344e83",
  air: "#007567",
  bump: "#eaf0f8",
};

const controls = {
  height: { scale: 0.001, label: (n) => `${n} mm` },
  damping: { scale: 1, label: (n) => `${n.toLocaleString("en-US")} N·s/m` },
  stiffness: { scale: 1000, label: (n) => `${n.toFixed(2)} kN/m` },
  volume: { scale: 0.001, label: (n) => `${n.toFixed(2)} L` },
};

const plotScales = {
  body: { scale: 1000, end: runDuration, divisions: 5 },
  acceleration: { scale: 1, end: 0.8, divisions: 4 },
  compression: { scale: 1000, end: runDuration, divisions: 5 },
  load: { scale: 0.001, end: 0.8, divisions: 4 },
};

const summaryFormats = {
  displacementPeak: (n) => (n * 1000).toFixed(2),
  accelerationPeak: (n) => n.toFixed(2),
  accelerationRms: (n) => n.toFixed(3),
  compressionPeak: (n) => (n * 1000).toFixed(2),
  minimumLoad: (n) => (n / 1000).toFixed(3),
  settlingTime: (n) => n === null ? `>${(runDuration - bumpDuration).toFixed(2)}` : n.toFixed(2),
};

function sizeCanvas(canvas, width, height) {
  const resolution = window.devicePixelRatio || 1;
  canvas.width = Math.round(width * resolution);
  canvas.height = Math.round(height * resolution);
  const context = canvas.getContext("2d");
  context.setTransform(resolution, 0, 0, resolution, 0, 0);
  return context;
}

function line(context, ...points) {
  context.beginPath();
  context.moveTo(...points[0]);
  for (const point of points.slice(1)) context.lineTo(...point);
  context.stroke();
}

function spring(context, x, start, end, turns, width) {
  const increment = (end - start) / (turns + 2);
  const points = [[x, start], [x, start + increment]];
  for (let i = 0; i < turns; i++) {
    points.push([x + (i % 2 === 0 ? -width : width), start + increment * (i + 1.5)]);
  }
  points.push([x, end - increment], [x, end]);
  line(context, ...points);
}

function drawQuarterCar(scene, time, body, wheel, bumpHeight) {
  const { context, width, height, type } = scene;
  const roadBase = 194;
  const wheelX = 160;
  const displacementScale = 800;
  const bodyBottom = 67 - body * displacementScale;
  const wheelCenter = 150 - wheel * displacementScale;
  const roadAtWheel = roadBase - roadHeight(time, bumpHeight) * displacementScale;
  const color = colors[type];

  context.save();
  context.scale(width / 320, height / 216);
  context.clearRect(0, 0, 320, 216);
  context.lineJoin = "round";
  context.lineCap = "round";

  // The bump profile moves past the fixed wheel center at the simulation clock.
  // Its height at the wheel is the same road input used in the force balance.
  context.beginPath();
  for (let x = 0; x <= 320; x += 2) {
    const passingTime = time + (x - wheelX) * bumpDuration / 130;
    const y = roadBase - roadHeight(passingTime, bumpHeight) * displacementScale;
    if (x === 0) context.moveTo(x, y);
    else context.lineTo(x, y);
  }
  context.strokeStyle = colors.axis;
  context.lineWidth = 2;
  context.stroke();
  context.lineTo(320, 216);
  context.lineTo(0, 216);
  context.closePath();
  context.fillStyle = "#e6ebf3";
  context.fill();

  context.strokeStyle = colors.muted;
  context.lineWidth = 2.5;
  spring(context, wheelX, wheelCenter + 13, roadAtWheel, 4, 5);
  line(context, [135, wheelCenter - 12], [185, wheelCenter - 12]);
  line(context, [184, bodyBottom], [184, (bodyBottom + wheelCenter - 12) / 2 + 4]);
  const damperMiddle = (bodyBottom + wheelCenter - 12) / 2;
  line(context, [176, damperMiddle - 5], [176, damperMiddle + 5], [192, damperMiddle + 5], [192, damperMiddle - 5]);
  line(context, [184, damperMiddle + 5], [184, wheelCenter - 12]);

  context.strokeStyle = color;
  if (type === "coil") {
    spring(context, 136, bodyBottom, wheelCenter - 12, 7, 9);
  } else {
    const bellowHeight = Math.max(8, (wheelCenter - 12 - bodyBottom) * 0.68);
    const bellowTop = (bodyBottom + wheelCenter - 12 - bellowHeight) / 2;
    line(context, [136, bodyBottom], [136, wheelCenter - 12]);
    context.beginPath();
    context.roundRect(123, bellowTop, 26, bellowHeight, 5);
    context.fillStyle = "#dceeea";
    context.fill();
    context.stroke();
    line(context, [123, bellowTop + bellowHeight / 2], [149, bellowTop + bellowHeight / 2]);
  }

  context.beginPath();
  context.roundRect(98, bodyBottom - 28, 124, 28, 5);
  context.fillStyle = color;
  context.fill();

  context.beginPath();
  context.arc(wheelX, wheelCenter, 14, 0, 2 * Math.PI);
  context.fillStyle = colors.ink;
  context.fill();
  context.beginPath();
  context.arc(wheelX, wheelCenter, 6, 0, 2 * Math.PI);
  context.fillStyle = "#dce3ed";
  context.fill();
  context.restore();
}

function axisStep(span) {
  const order = 10 ** Math.floor(Math.log10(span / 4));
  const estimate = span / 4 / order;
  return ([1, 2, 2.5, 5, 10].find((step) => step >= estimate) ?? 10) * order;
}

function plotBounds(coil, air, scale, samples) {
  let min = 0;
  let max = 0;
  for (let i = 0; i <= samples; i++) {
    min = Math.min(min, coil[i] * scale, air[i] * scale);
    max = Math.max(max, coil[i] * scale, air[i] * scale);
  }
  const step = axisStep(max - min || 1);
  return { bottom: Math.floor(min / step) * step, top: Math.ceil((max || step) / step) * step, step };
}

function preparePlot(plot, coil, air) {
  const { width, height } = plot.canvas.getBoundingClientRect();
  plot.context = sizeCanvas(plot.canvas, width, height);
  const background = sizeCanvas(plot.background, width, height);
  const { end, divisions, scale } = plotScales[plot.name];
  const samples = Math.round(end / timeStep);
  const { bottom, top, step } = plotBounds(coil, air, scale, samples);
  const frame = { left: 43, right: width - 14, top: 9, bottom: height - 34 };
  const x = (time) => frame.left + (frame.right - frame.left) * time / end;
  const y = (value) => frame.bottom - (frame.bottom - frame.top) * (value - bottom) / (top - bottom);
  plot.geometry = { width, height, frame, x, y, end, scale };

  background.fillStyle = colors.bump;
  background.fillRect(frame.left, frame.top, x(bumpDuration) - frame.left, frame.bottom - frame.top);
  background.font = "12px system-ui, sans-serif";
  background.textBaseline = "middle";
  background.textAlign = "right";

  const yTicks = Math.round((top - bottom) / step);
  for (let i = 0; i <= yTicks; i++) {
    const value = bottom + i * step;
    const pixel = y(value);
    background.strokeStyle = Math.abs(value) < step * 0.001 ? colors.axis : colors.grid;
    line(background, [frame.left, pixel], [frame.right, pixel]);
    background.fillStyle = colors.muted;
    background.fillText(String(Number(value.toPrecision(6))), frame.left - 7, pixel);
  }

  background.textAlign = "center";
  for (let i = 0; i <= divisions; i++) {
    const time = i * end / divisions;
    const pixel = x(time);
    background.strokeStyle = colors.grid;
    line(background, [pixel, frame.top], [pixel, frame.bottom]);
    background.fillText(end < 1 ? time.toFixed(1) : String(time), pixel, frame.bottom + 12);
  }
  background.fillText("Time (s)", (frame.left + frame.right) / 2, height - 6);
  background.strokeStyle = colors.axis;
  line(background, [frame.left, frame.top], [frame.left, frame.bottom], [frame.right, frame.bottom]);

  const stride = Math.max(1, Math.floor(samples / (2 * width)));
  for (const [series, color, pattern] of [[coil, colors.coil, [5, 4]], [air, colors.air, []]]) {
    background.beginPath();
    background.moveTo(x(0), y(series[0] * scale));
    for (let i = stride; i < samples; i += stride) {
      background.lineTo(x(i * timeStep), y(series[i] * scale));
    }
    background.lineTo(x(end), y(series[samples] * scale));
    background.lineWidth = 1.8;
    background.strokeStyle = color;
    background.setLineDash(pattern);
    background.stroke();
  }
}

function drawPlot(plot, time, coil, air) {
  const { context, background, geometry } = plot;
  const { width, height, frame, x, y, end, scale } = geometry;
  context.clearRect(0, 0, width, height);
  context.drawImage(background, 0, 0, width, height);

  if (time <= end) {
    const cursor = x(time);
    context.strokeStyle = colors.muted;
    line(context, [cursor, frame.top], [cursor, frame.bottom]);
    for (const [value, color] of [[coil, colors.coil], [air, colors.air]]) {
      context.beginPath();
      context.arc(cursor, y(value * scale), 3, 0, 2 * Math.PI);
      context.fillStyle = color;
      context.fill();
    }
  }

  for (const [label, value] of [[plot.coilValue, coil], [plot.airValue, air]]) {
    const scaled = value * scale;
    label.textContent = (Math.abs(scaled) < 0.005 ? 0 : scaled).toFixed(2);
  }
}

function mountSimulation(root) {
  const inputs = [...root.querySelectorAll(".suspension-setting input")];
  const values = Object.fromEntries(inputs.map((input) => [input.name, root.querySelector(`[data-value="${input.name}"]`)]));
  const airRate = root.querySelector("[data-air-rate]");
  const timeline = root.querySelector("#suspension-time");
  const clock = root.querySelector("[data-clock]");
  const playButton = root.querySelector('[data-action="play"]');
  const pauseButton = root.querySelector('[data-action="pause"]');
  const resetButton = root.querySelector('[data-action="reset"]');
  const caption = root.querySelector("[data-run-caption]");
  const summaryRows = [...root.querySelectorAll("[data-metric]")];
  const scenes = [...root.querySelectorAll("[data-scene]")].map((canvas) => ({ canvas, type: canvas.dataset.scene }));
  const plots = [...root.querySelectorAll("[data-plot]")].map((canvas) => ({
    canvas,
    name: canvas.dataset.plot,
    background: document.createElement("canvas"),
    coilValue: canvas.parentElement.querySelector("[data-current-coil]"),
    airValue: canvas.parentElement.querySelector("[data-current-air]"),
  }));

  let settings;
  let coil;
  let air;
  let time = 0;
  let playbackFrame = 0;
  let calculationFrame = 0;

  function render() {
    const index = Math.round(time / timeStep);
    timeline.value = time;
    clock.textContent = `${time.toFixed(2)} / ${runDuration.toFixed(2)} s`;
    for (const scene of scenes) {
      const series = scene.type === "coil" ? coil.series : air.series;
      drawQuarterCar(scene, time, series.body[index], series.wheel[index], settings.height);
    }
    for (const plot of plots) {
      drawPlot(plot, time, coil.series[plot.name][index], air.series[plot.name][index]);
    }
  }

  function prepareCanvases() {
    for (const scene of scenes) {
      const { width, height } = scene.canvas.getBoundingClientRect();
      scene.width = width;
      scene.height = height;
      scene.context = sizeCanvas(scene.canvas, width, height);
    }
    for (const plot of plots) {
      preparePlot(plot, coil.series[plot.name], air.series[plot.name]);
    }
    render();
  }

  function calculate() {
    calculationFrame = 0;
    settings = Object.fromEntries(inputs.map((input) => {
      const value = input.valueAsNumber;
      const { scale, label } = controls[input.name];
      values[input.name].value = label(value);
      return [input.name, value * scale];
    }));
    airRate.textContent = `${(airStiffness(settings.volume) / 1000).toFixed(3)} kN/m`;
    coil = solveSuspension(settings, false);
    air = solveSuspension(settings, true);
    caption.textContent = inputs.every((input) => input.valueAsNumber === Number(input.defaultValue))
      ? "Live results at report baseline settings"
      : "Live results at adjusted settings";
    for (const row of summaryRows) {
      const metric = row.dataset.metric;
      const format = summaryFormats[metric];
      row.cells[1].textContent = format(coil.summary[metric]);
      row.cells[2].textContent = format(air.summary[metric]);
    }
    prepareCanvases();
  }

  function pause() {
    cancelAnimationFrame(playbackFrame);
    playbackFrame = 0;
    playButton.disabled = false;
    pauseButton.disabled = true;
  }

  function play() {
    if (time >= runDuration) time = 0;
    const startTime = time;
    let startedAt;
    playButton.disabled = true;
    pauseButton.disabled = false;
    function advance(timestamp) {
      startedAt ??= timestamp;
      time = Math.min(runDuration, startTime + (timestamp - startedAt) / 2000);
      render();
      if (time < runDuration) playbackFrame = requestAnimationFrame(advance);
      else pause();
    }
    playbackFrame = requestAnimationFrame(advance);
  }

  for (const input of inputs) {
    input.value = input.defaultValue;
    input.addEventListener("input", () => {
      pause();
      cancelAnimationFrame(calculationFrame);
      calculationFrame = requestAnimationFrame(calculate);
    });
  }
  timeline.addEventListener("input", () => {
    pause();
    time = timeline.valueAsNumber;
    render();
  });
  playButton.addEventListener("click", play);
  pauseButton.addEventListener("click", pause);
  resetButton.addEventListener("click", () => {
    pause();
    cancelAnimationFrame(calculationFrame);
    for (const input of inputs) input.value = input.defaultValue;
    time = 0;
    calculate();
  });

  root.hidden = false;
  calculate();
  const observer = new ResizeObserver(prepareCanvases);
  observer.observe(root);
}

const simulation = document.querySelector("[data-suspension-simulation]");
if (simulation) mountSimulation(simulation);
