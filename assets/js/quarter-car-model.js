// Report sections 1, 3 and 5. SI units throughout the integration.
const sprungMass = 300;
const unsprungMass = 60;
const tireStiffness = 190000;
const gravity = 9.81;
const airArea = 0.015;
const airExponent = 1.30;
const atmosphericPressure = 101325;
const equilibriumPressure = atmosphericPressure + sprungMass * gravity / airArea;
const staticTireLoad = (sprungMass + unsprungMass) * gravity;

export const bumpDuration = 0.20;
export const timeStep = 0.0005;
export const runDuration = 5;
const rmsDuration = 2;

export function roadHeight(time, height) {
  if (time < 0 || time > bumpDuration) return 0;
  return height / 2 * (1 - Math.cos(2 * Math.PI * time / bumpDuration));
}

export function airStiffness(volume) {
  return airExponent * equilibriumPressure * airArea ** 2 / volume;
}

function suspensionForce(body, bodyVelocity, wheel, wheelVelocity, settings, air) {
  const compression = wheel - body;
  const compressedVolumeFraction = airArea * compression / settings.volume;

  // Equation (5) with the equilibrium force subtracted. log1p/expm1
  // retain precision as the compression approaches zero.
  const spring = air
    ? airArea * equilibriumPressure * Math.expm1(-airExponent * Math.log1p(-compressedVolumeFraction))
    : settings.stiffness * compression;
  return spring + settings.damping * (wheelVelocity - bodyVelocity);
}

function derivative(time, state, settings, air) {
  const [body, bodyVelocity, wheel, wheelVelocity] = state;
  const force = suspensionForce(body, bodyVelocity, wheel, wheelVelocity, settings, air);
  const tireForce = tireStiffness * (roadHeight(time, settings.height) - wheel);
  return [bodyVelocity, force / sprungMass, wheelVelocity, (tireForce - force) / unsprungMass];
}

function rk4(time, state, settings, air) {
  const halfStep = timeStep / 2;
  const k1 = derivative(time, state, settings, air);
  const k2 = derivative(time + halfStep, state.map((x, i) => x + halfStep * k1[i]), settings, air);
  const k3 = derivative(time + halfStep, state.map((x, i) => x + halfStep * k2[i]), settings, air);
  const k4 = derivative(time + timeStep, state.map((x, i) => x + timeStep * k3[i]), settings, air);
  return state.map((x, i) => x + timeStep / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]));
}

function summarize(series) {
  let displacementPeak = 0;
  let accelerationPeak = 0;
  let compressionPeak = 0;
  let minimumLoad = Infinity;
  let accelerationIntegral = 0;
  const rmsSteps = Math.round(rmsDuration / timeStep);

  for (let i = 0; i < series.body.length; i++) {
    displacementPeak = Math.max(displacementPeak, Math.abs(series.body[i]));
    accelerationPeak = Math.max(accelerationPeak, Math.abs(series.acceleration[i]));
    compressionPeak = Math.max(compressionPeak, Math.abs(series.compression[i]));
    minimumLoad = Math.min(minimumLoad, series.load[i]);
    if (i > 0 && i <= rmsSteps) {
      accelerationIntegral += (series.acceleration[i - 1] ** 2 + series.acceleration[i] ** 2) * timeStep / 2;
    }
  }

  const threshold = 0.02 * displacementPeak;
  const bumpExit = Math.round(bumpDuration / timeStep);
  let lastOutside = series.body.length - 1;
  while (lastOutside >= bumpExit && Math.abs(series.body[lastOutside]) <= threshold) lastOutside--;
  const settledAt = (lastOutside + 1) * timeStep;

  return {
    displacementPeak,
    accelerationPeak,
    accelerationRms: Math.sqrt(accelerationIntegral / rmsDuration),
    compressionPeak,
    minimumLoad,
    settlingTime: settledAt <= runDuration ? Math.max(0, settledAt - bumpDuration) : null,
  };
}

export function solveSuspension(settings, air) {
  const steps = Math.round(runDuration / timeStep);
  const series = {
    body: new Float64Array(steps + 1),
    wheel: new Float64Array(steps + 1),
    acceleration: new Float64Array(steps + 1),
    compression: new Float64Array(steps + 1),
    load: new Float64Array(steps + 1),
  };
  let state = [0, 0, 0, 0];

  for (let i = 0; i <= steps; i++) {
    const time = i * timeStep;
    const [body, bodyVelocity, wheel, wheelVelocity] = state;
    series.body[i] = body;
    series.wheel[i] = wheel;
    series.acceleration[i] = suspensionForce(body, bodyVelocity, wheel, wheelVelocity, settings, air) / sprungMass;
    series.compression[i] = wheel - body;
    series.load[i] = staticTireLoad + tireStiffness * (roadHeight(time, settings.height) - wheel);
    if (i < steps) state = rk4(time, state, settings, air);
  }

  return { series, summary: summarize(series) };
}
