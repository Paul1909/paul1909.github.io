// The land: terrain chunks and their material. Field rows, crops, flooded paddies, forest floor, rock, cinders and roads are
// painted per pixel over the colours the world generator gives each vertex.
import * as THREE from 'three';
import { material } from './gfx.js';

export function createGround(scene, origin) {
  const mat = material({
    vs: /* glsl */`
      attribute vec4 aCol, aW, aE; attribute vec2 aF;
      varying vec3 vC; varying vec4 vWt, vE; varying vec2 vF;
      void main(){ vC = aCol.rgb * aCol.rgb; vWt = aW; vE = aE; vF = aF; place(position, normal); }`,
    fs: /* glsl */`
      varying vec3 vC; varying vec4 vWt, vE; varying vec2 vF;
      void main(){
        vec2 xz = vW.xz;
        vec3 to = vW - cameraPosition; float dist = length(to);
        float grass = vWt.x, wheat = vWt.y, forest = vWt.z, rock = vWt.w, rows = vE.a;
        vec4 n2 = texture(uNoise, xz / 2.), n8 = texture(uNoise, xz / 8.), n32 = texture(uNoise, xz / 32.), n256 = texture(uNoise, xz / 256.);
        vec4 tA = texture(uNoise, vec2(xz.x + xz.y * 2., xz.x * 2. - xz.y) / 512.);
        vec4 tB = texture(uNoise, vec2(xz.x * 3. - xz.y, xz.x + xz.y * 3.) / 256.);
        float cinder = smoothstep(.34, .66, vE.x + ((n8.b - .5) * .9 + (n2.r - .5) * .35) * smoothstep(.02, .14, vE.x));
        vec3 c = vC;
        c *= ((n256.r - .5) * .42 + 1.) * ((n32.g - .5) * .22 + 1.) * ((tB.g - .5) * .3 + 1.);
        c *= 1. + ((n8.g - .5) * .75 + (n2.b - .5) * .8) * grass;
        c = mix(c, c * vec3(1.34, 1.16, .68), smoothstep(.5, .72, tB.r * .62 + tA.g * .38) * grass * .7);
        c = mix(c, c * vec3(.74, .9, .62), smoothstep(.53, .72, tA.r) * max(grass, rows) * .55);
        // standing crop and drill rows along the field's own direction
        float way = step(.5, vF.y) * step(vF.y, 1.02);
        c *= 1. + (n8.a - .5) * wheat * .34;
        float along = mix(xz.x * 4. - xz.y, xz.x + xz.y * 4., way) * .25;
        float row = along + (n8.g - .5) * .22 + (n32.r - .5) * .55;
        float fine = fwidth(along);
        float shown = smoothstep(.46, .16, fine) * rows;
        float straw = smoothstep(-.55, .7, cos(row * 6.28318) + (n2.a - .5) * 1.5 + (n2.b - .5) * .9);
        float broken = smoothstep(.24, .72, tB.b * .55 + n8.r * .45);
        c *= mix(vec3(1.), mix(vec3(.7, .65, .58), vec3(1.18, 1.15, 1.08), straw), shown * broken);
        float sw = row * .785398, wide = smoothstep(2.2, .7, fine) * rows;
        float wr = (broken * .55 + .45) * smoothstep(360., 150., dist) * min(n32.b * 1.6, 1.);
        c *= mix(vec3(1.), vec3(1.32, 1.28, 1.15), smoothstep(.89, .96, cos(sw) + (n2.b - .5) * .2) * wide * wr);
        c *= 1. - smoothstep(.92, .985, cos(sw + .66) + (n2.b - .5) * .12) * wide * wr * .3;
        c *= 1. + (n32.b * .45 + n8.g * .55 - .5) * rows * .6 + (n2.a - .5) * rows * .45;
        float tram = smoothstep(.972, .996, abs(cos(along * .19635))) * smoothstep(.9, .35, fine) * smoothstep(700., 140., dist);
        c *= 1. - tram * (rows * .2 + wheat * .4);
        // far crop looks into the stalks: a deeper gold, darkest toward the sun
        float away = smoothstep(45., 170., dist);
        float into = smoothstep(-.35, .55, dot(normalize(to.xz + vec2(1e-4, 0.)), SUNF));
        c *= mix(vec3(1.), mix(vec3(.98, .9, .72), vec3(.88, .77, .56), into), wheat * away);
        float gust = texture(uNoise, vec2(xz.x + xz.y * .5, xz.y * 2. - xz.x) / 64. - vec2(.86, .51) * uTime * .045).g;
        c *= 1. + (gust - .5) * wheat * .72 + (tB.b - .5) * max(wheat, rows * .7) * .55 * away;
        float scald = n256.g * .7 + tA.r * .3, worked = max(rows, wheat * .6);
        c = mix(c, c * vec3(.62, .5, .38), smoothstep(.56, .7, scald) * worked * .8);
        c = mix(c, c * vec3(1.2, 1.18, 1.08), smoothstep(.4, .26, scald) * worked * .7);
        // paddies: level basins between grassy banks, which run square on the flat and along the contours on a slope.
        // Some lie flooded and hold the sky, some are planted out in rows, some stand green
        float paddy = smoothstep(1.25, 1.6, vF.y), flood = 0., young = 0.;
        if (paddy > .004) {
          float tilt = sqrt(max(1. - vN.y * vN.y, 0.)), px = dist * uPix / max(abs(to.y) / dist, .05);
          vec2 cell = vec2(34., 64.), g = xz + vec2(n32.r - .5, n32.g - .5) * 1.6, id = floor(g / cell), e2 = (.5 - abs(fract(g / cell) - .5)) * cell;
          float lev = vW.y / .62 + (n32.b - .5) * .3, rise = abs(fract(lev) - .5);
          float bank = min(min(e2.x, e2.y), (.5 - rise) * .62 / max(tilt, .012));
          float bund = smoothstep(1.05 + min(px * .5, 1.5), .45, bank + (n2.b - .5) * .35) * min(1., 1.5 / max(px * .8, .001));
          float h = fract(sin(dot(mod(id, 512.), vec2(12.9898, 78.233))) * 43758.5453);
          float green = smoothstep(.76, .78, h); young = smoothstep(.4, .42, h) * (1. - green);
          vec3 sprout = mix(vec3(.05, .115, .02), vec3(.12, .2, .035), n8.g);
          float rowp = smoothstep(.1, .75, cos(xz.x * 6.28318 / .33 + (n2.r - .5) * 1.2)) * smoothstep(.2, .6, n2.a + .15), close = smoothstep(.3, .1, px / .33 * .6);
          float plants = mix(.34, rowp * .85, close) * (young * .8 + .06);
          c = mix(c, mix(mix(vec3(.05, .042, .034), sprout, plants), sprout * (n8.b * .5 + .75) * (rowp * .5 * close + .72), green), paddy);
          c = mix(c, mix(vec3(.075, .105, .03), vec3(.16, .15, .055), n8.r) * (n2.g * .6 + .7), bund * paddy);
          flood = paddy * (1. - bund) * (1. - green) * (1. - plants * .75);
        }
        // woodland floor, rock, scrub on the steep
        c = mix(c, vec3(.13, .072, .024), smoothstep(.58, .82, n2.g) * forest * .6) * (1. + (n8.r - .5) * forest * .7);
        float steep = smoothstep(.05, .16, 1. - vN.y) * (1. - cinder);
        c = mix(c, vec3(.036, .047, .013) * (n8.b * 1.4 + .35), smoothstep(.52, .68, n32.g * .6 + n8.g * .4) * steep * .7);
        if (rock > .01) {
          float bed = texture(uNoise, vec2((xz.x + xz.y) / 64., vW.y / 8.)).g;
          c = mix(c, c * (bed * 1.5 + .25), rock);
          c = mix(c, vec3(.21, .2, .17), smoothstep(.62, .86, n8.r) * rock * .45);
        }
        // cinders and roads
        float pebble = texture(uNoise, xz / 4.).a, grit = texture(uNoise, xz).a;
        c *= mix(1., pebble * .7 + .7, max(cinder, vE.z * .45)) * mix(1., grit * .34 + .86, cinder);
        c = mix(c, c * vec3(1.5, 1.14, .72), cinder * smoothstep(.42, .72, n8.g));
        c = mix(c, vec3(.17, .128, .058) * (n2.b + .5), sat(max(vE.x - cinder, 0.) * 1.4));
        // close to, the soil lies in the shade of the blades that stand on it
        float under = max(grass, wheat * .75) * (1. - cinder) * smoothstep(75., 24., dist);
        c *= mix(vec3(1.), vec3(.6, .62, .5), under);
        c = mix(c, vec3(.055, .037, .013) * (n2.b + .55), smoothstep(.45, .9, wheat) * (1. - cinder) * smoothstep(80., 30., dist) * .75);
        c *= 1. - vE.y * .42;

        // snow: deep on the fields, trodden on the roads, thin on the cinders, blown off the rock
        float sn = uSnow * smoothstep(.62, .86, vN.y + (n8.g - .5) * .16 + uSnow * .1) * (1. - rock * .75);
        sn *= 1. - forest * smoothstep(.45, .75, n2.g) * .55;
        sn *= 1. - cinder * smoothstep(.36, .6, n2.a) * .8;
        sn *= 1. - vE.z * smoothstep(.4, .62, n8.b * .6 + n2.r * .4) * .6;
        sn *= 1. - shown * (1. - straw) * .34 - steep * smoothstep(.5, .7, n8.b) * .5;
        c = mix(c, SNOW * ((n32.g - .5) * .12 + (n8.r - .5) * .08 + 1.) * (1. - vE.y * .2), sn);

        vec2 a = texture(uSlope, xz / 8.).xy - .5, b = texture(uSlope, xz / 64.).xy - .5;
        float rough = .55 + rock * 1.4 - vE.x * .4;
        vec3 n = normalize(vN) + vec3(a.x, 0., a.y) * smoothstep(320., 30., dist) * rough + vec3(b.x, 0., b.y) * rough * .55;
        n = mix(n, normalize(vN) + vec3(b.x, 0., b.y) * .7 + vec3(a.x, 0., a.y) * .22 * smoothstep(120., 20., dist), sn);
        n += vec3(SUNF.x, 0., SUNF.y) * (wheat * .85 + grass * .55) * .6 * (1. - sn);
        n = normalize(n);
        float cover = min(max(grass, wheat) * .85 + rows * .6, 1.);
        float lift = (mix(.13, .46, cover) + vE.x * ((n2.a - .5) * .5 + .2)) * (1. - rock) * (1. - forest * .8) * (1. - vE.y * .6);
        lift = mix(lift, .1, sn);
        float hz = horizonVis(vF.x);
        vec3 o = lit(c, n, mix(uFill, 1., sn * .6), hz, lift);
        float spark = texture(uNoise, xz * 1.7).b * texture(uNoise, xz * 2.9 + cameraPosition.xz * .013).a;      // crystals
        o += (uSunC * hz * .5 + uLamps * .25) * smoothstep(.62, .78, spark) * sn * smoothstep(45., 6., dist);
        // toward the sun, crops and grass glow along their edges
        float mu = max(dot(to / dist, uSunDir), 0.);
        o += c * uSunC * pow(mu, 5.) * cover * .34 * uSunVis * hz * (1. - sn);
        if (flood > .01) {                                                    // still water, a hand deep
          vec3 V = -to / dist;
          vec2 rip = (texture(uSlope, xz / 9. + vec2(.011, .017) * uTime).xy - .5) * .035 + (texture(uSlope, xz / 40. - vec2(.004, .006) * uTime).xy - .5) * .03;
          vec3 R = reflect(-V, normalize(vec3(-rip.x, 1., -rip.y))); R.y = abs(R.y) + .003;
          vec3 sky = mirrorSky(R);
          vec2 proj = R.xz / (R.y + .11);
          float cl = texture(uNoise, proj * .115 + uCloudSh).r * .7 + texture(uNoise, proj * .36 + uCloudSh).g * .3;
          sky = mix(sky, mix(uCloudS, uCloudL, .7), smoothstep(.56, .8, cl) * smoothstep(.03, .25, R.y) * .6);
          float fr = .3 + .7 * pow(1. - max(V.y, 0.), 2.6);
          vec3 hs = normalize(V + uSunDir); vec2 miss = -hs.xz / max(hs.y, .05) - rip;
          sky += min(uSunC * exp(dot(miss, miss) * -900.) * uSunVis * hz * 2.2, vec3(9.));
          o = mix(o, sky + o * .3, flood * fr * mix(1., .8, smoothstep(150., 900., dist)) * (1. - uSnow * .8));
        }
        gl_FragColor = vec4(fogged(o), 1.);
        /*OUT*/
      }`,
  });
  const depthless = new Map();
  return {
    material: mat,
    add(data) {
      const t = data.terrain, meshes = [];
      const base = new THREE.BufferGeometry();
      base.setAttribute('position', new THREE.BufferAttribute(t.position, 3));
      base.setAttribute('normal', new THREE.BufferAttribute(t.normal, 4, true));
      base.setAttribute('aCol', new THREE.BufferAttribute(t.color, 4, true));
      base.setAttribute('aW', new THREE.BufferAttribute(t.weights, 4, true));
      base.setAttribute('aE', new THREE.BufferAttribute(t.extra, 4, true));
      base.setAttribute('aF', new THREE.BufferAttribute(t.far, 2));
      t.parts.forEach((part, i) => {
        if (!part.indices.length) return;
        const g = new THREE.BufferGeometry();
        for (const [k, v] of Object.entries(base.attributes)) g.setAttribute(k, v);
        g.setIndex(new THREE.BufferAttribute(part.indices, 1));
        const b = part.box;
        g.boundingBox = new THREE.Box3(new THREE.Vector3(b[0], b[1], b[2]), new THREE.Vector3(b[3], b[4], b[5]));
        g.boundingSphere = g.boundingBox.getBoundingSphere(new THREE.Sphere());
        const mesh = new THREE.Mesh(g, mat);
        mesh.matrixAutoUpdate = false;
        mesh.castShadow = false;                    // hills shade the land through the baked skyline, so no acne
        mesh.renderOrder = 5;                       // after everything that stands in front of it
        origin.anchor(mesh, data.z0);
        scene.add(mesh);
        meshes.push(mesh);
      });
      depthless.set(data.index, meshes);
    },
    remove(index) {
      for (const mesh of depthless.get(index) ?? []) { origin.release(mesh); scene.remove(mesh); mesh.geometry.dispose(); }
      depthless.delete(index);
    },
  };
}
