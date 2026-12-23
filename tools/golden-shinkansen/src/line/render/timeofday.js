// Time of day as one continuous track: golden hour → sunset → dusk → blue hour.
// Every value that depends on the hour is keyed here so sun, sky, haze and lamps always agree.
import * as THREE from 'three';
import { clamp, lerp, smoothstep } from '../core/math.js';

const COLOR_KEYS = [
  'sunColor', 'skyZenith', 'skyMid', 'skyHorizonSun', 'skyHorizonAway', 'skyGlow',
  'fogSun', 'fogAway', 'hemiSky', 'hemiGround', 'cloudLit', 'cloudShade', 'moonColor',
];

// t, then numbers, then sRGB colours. `groundFill` scales how much sky light reaches the ground and the
// crop (they shade themselves): low while the sun is up, so that sunlit and shaded ground stand well apart.
const KEYS = [
  {
    t: 0.0, sunElevation: 11.0, sunIntensity: 5.2, hemiIntensity: 1.06, groundFill: 0.68, fogDensity: 0.0002, valleyDensity: 0.0024,
    exposure: 0.98, lamps: 0.0, cloudAmount: 0.4, glow: 1.0, stars: 0, moon: 0.62, moonColor: 0xfff3e2,
    sunColor: 0xffc890, skyZenith: 0x5f7fbd, skyMid: 0xb3b2d2, skyHorizonSun: 0xfad2a8, skyHorizonAway: 0xe9cbcb, skyGlow: 0xffbd80,
    fogSun: 0xecc3a0, fogAway: 0xc9b6c4, hemiSky: 0xbab8dc, hemiGround: 0x8a7462, cloudLit: 0xffe3cf, cloudShade: 0x9d96b4,
  },
  {
    t: 0.24, sunElevation: 6.2, sunIntensity: 4.8, hemiIntensity: 0.98, groundFill: 0.72, fogDensity: 0.00021, valleyDensity: 0.0028,
    exposure: 1.02, lamps: 0.0, cloudAmount: 0.42, glow: 1.12, stars: 0.04, moon: 0.72, moonColor: 0xffeeda,
    sunColor: 0xffb070, skyZenith: 0x5269ac, skyMid: 0xa49dc8, skyHorizonSun: 0xffc090, skyHorizonAway: 0xdaafbd, skyGlow: 0xffa668,
    fogSun: 0xeda780, fogAway: 0xb3a0ba, hemiSky: 0xa3a4da, hemiGround: 0x74594e, cloudLit: 0xffc8a6, cloudShade: 0x897ea6,
  },
  {
    t: 0.46, sunElevation: 1.8, sunIntensity: 2.8, hemiIntensity: 1.28, groundFill: 0.86, fogDensity: 0.00022, valleyDensity: 0.0029,
    exposure: 1.12, lamps: 0.35, cloudAmount: 0.46, glow: 1.2, stars: 0.18, moon: 0.95, moonColor: 0xffe6cc,
    sunColor: 0xff8048, skyZenith: 0x434f93, skyMid: 0x9583ae, skyHorizonSun: 0xff9560, skyHorizonAway: 0xc089ab, skyGlow: 0xff7f48,
    fogSun: 0xdc8468, fogAway: 0x9479a2, hemiSky: 0xa18dc4, hemiGround: 0x684640, cloudLit: 0xff9e80, cloudShade: 0x665684,
  },
  {
    t: 0.6, sunElevation: -1.0, sunIntensity: 0.62, hemiIntensity: 1.3, groundFill: 1.0, fogDensity: 0.00022, valleyDensity: 0.0026,
    exposure: 1.24, lamps: 0.8, cloudAmount: 0.46, glow: 0.88, stars: 0.42, moon: 1.15, moonColor: 0xffecd8,
    sunColor: 0xff7258, skyZenith: 0x283479, skyMid: 0x6a5c9e, skyHorizonSun: 0xee8068, skyHorizonAway: 0x8f6aa0, skyGlow: 0xf27050,
    fogSun: 0xa8697a, fogAway: 0x6a5b92, hemiSky: 0x7a72bc, hemiGround: 0x4a4056, cloudLit: 0xf08a8c, cloudShade: 0x413d6c,
  },
  {
    t: 0.78, sunElevation: -4.2, sunIntensity: 0.34, hemiIntensity: 1.35, groundFill: 1.0, fogDensity: 0.0002, valleyDensity: 0.0024,
    exposure: 1.38, lamps: 1.0, cloudAmount: 0.42, glow: 0.52, stars: 0.75, moon: 1.3, moonColor: 0xf4f0ee,
    sunColor: 0x9aa0e4, skyZenith: 0x14205a, skyMid: 0x3a3f82, skyHorizonSun: 0xa56a8c, skyHorizonAway: 0x51508c, skyGlow: 0xb05c70,
    fogSun: 0x5f4f7c, fogAway: 0x3c4378, hemiSky: 0x5964b0, hemiGround: 0x33324e, cloudLit: 0x8f6c94, cloudShade: 0x29305a,
  },
  {
    t: 1.0, sunElevation: -7.5, sunIntensity: 0.3, hemiIntensity: 1.35, groundFill: 1.0, fogDensity: 0.00018, valleyDensity: 0.0021,
    exposure: 1.5, lamps: 1.0, cloudAmount: 0.38, glow: 0.26, stars: 1.0, moon: 1.4, moonColor: 0xe6eeff,
    sunColor: 0x8a9ade, skyZenith: 0x0a1442, skyMid: 0x20306c, skyHorizonSun: 0x5c4e80, skyHorizonAway: 0x2e3d74, skyGlow: 0x5c4878,
    fogSun: 0x3a3a62, fogAway: 0x26356a, hemiSky: 0x4258a2, hemiGround: 0x272c4a, cloudLit: 0x51507e, cloudShade: 0x1a244c,
  },
];

const NUMBER_KEYS = Object.keys(KEYS[0]).filter((k) => k !== 't' && !COLOR_KEYS.includes(k));

// Seconds spent crossing each stretch of the day (golden hour lingers).
const PACE = [
  { to: 0.46, seconds: 235 },
  { to: 0.78, seconds: 165 },
  { to: 1.0, seconds: 110 },
];
const HOLD_SECONDS = 70;

export function createTimeOfDay({ start = 0.04, speed = 1 } = {}) {
  const linear = KEYS.map((k) => {
    const out = { ...k };
    for (const name of COLOR_KEYS) out[name] = new THREE.Color(k[name]); // THREE.Color stores linear RGB
    return out;
  });
  const state = { t: start, held: 0, params: {} };
  for (const name of COLOR_KEYS) state.params[name] = new THREE.Color();

  function evaluate(t) {
    const v = clamp(t, 0, 1);
    let i = 0;
    while (i < linear.length - 2 && v > linear[i + 1].t) i++;
    const a = linear[i], b = linear[i + 1];
    const f = smoothstep(0, 1, (v - a.t) / (b.t - a.t));
    const mixF = lerp((v - a.t) / (b.t - a.t), f, 0.35);
    for (const name of NUMBER_KEYS) state.params[name] = lerp(a[name], b[name], mixF);
    for (const name of COLOR_KEYS) state.params[name].copy(a[name]).lerp(b[name], mixF);
    state.params.t = v;
  }
  evaluate(start);

  return {
    params: state.params,
    get t() { return state.t; },
    set(t) { state.t = clamp(t, 0, 1); state.held = 0; evaluate(state.t); },
    speed,
    update(dt) {
      const step = dt * this.speed;
      if (state.t >= 1) { state.held += step; return; }
      const leg = PACE.find((p) => state.t < p.to) || PACE[PACE.length - 1];
      const from = PACE[PACE.indexOf(leg) - 1]?.to ?? 0;
      state.t = Math.min(1, state.t + (step * (leg.to - from)) / leg.seconds);
      evaluate(state.t);
    },
    /** Once night has held for a while the next tunnel (or tunnel cut) rolls the clock back to gold. */
    get wantsNewDay() { return state.t >= 1 && state.held > HOLD_SECONDS; },
    newDay() { state.t = 0.02; state.held = 0; evaluate(state.t); },
  };
}
