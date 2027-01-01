/**
 * Procedurally builds a 3D model of the tulip 'Ad Rem' (Darwin Hybrid) and
 * exports it as a Meshopt-compressed GLB → public/models/ad-rem.glb
 *
 * Every petal, the stem, each leaf, the stamens and the pistil are separate
 * volumetric meshes. Colour is baked per vertex (scarlet-orange body,
 * fine golden-yellow rim, darker base), materials are PBR with sheen.
 *
 *   node scripts/build-tulip.mjs
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { Document, NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS, KHRMaterialsSheen } from '@gltf-transform/extensions';
import { meshopt, weld, dedup, prune } from '@gltf-transform/functions';
import { MeshoptEncoder, MeshoptDecoder } from 'meshoptimizer';
import { mkdirSync, statSync } from 'node:fs';

// ---------- helpers ----------
let seed = 20260514;
const rand = () => {
  seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const lin = (hex) => new THREE.Color(hex); // THREE.Color stores linear values when given sRGB hex (ColorManagement on)
const mix = (a, b, t) => a.clone().lerp(b, Math.min(1, Math.max(0, t)));
const smooth = (e0, e1, x) => { const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0))); return t * t * (3 - 2 * t); };

/** Grid surface from f(u,v) → {p:Vector3, c:Color}. Returns indexed BufferGeometry. */
function surface(nu, nv, f, flip = false) {
  const pos = [], col = [], idx = [];
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
    const { p, c } = f(i / nu, j / nv);
    pos.push(p.x, p.y, p.z); col.push(c.r, c.g, c.b);
  }
  const row = nu + 1;
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
    const a = j * row + i, b = a + 1, c = a + row, d = c + 1;
    if (flip) idx.push(a, b, c, b, d, c); else idx.push(a, c, b, b, c, d);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/** Strip joining two point sequences (front/back edge) to close a volume. */
function strip(ptsA, ptsB, colors) {
  const pos = [], col = [], idx = [];
  ptsA.forEach((p, k) => { pos.push(p.x, p.y, p.z, ptsB[k].x, ptsB[k].y, ptsB[k].z); const c = colors[k]; col.push(c.r, c.g, c.b, c.r, c.g, c.b); });
  for (let k = 0; k < ptsA.length - 1; k++) { const a = 2 * k; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
}

/** Turns a parametric mid-surface + thickness into a closed volumetric shell. */
function shell(nu, nv, mid, thick, color, edges = ['u0', 'u1', 'v1']) {
  const off = (u, v, s) => {
    const { p, n } = mid(u, v);
    return p.clone().addScaledVector(n, s * thick(u, v) * 0.5);
  };
  const front = surface(nu, nv, (u, v) => ({ p: off(u, v, 1), c: color(u, v, 1) }));
  const back = surface(nu, nv, (u, v) => ({ p: off(u, v, -1), c: color(u, v, -1) }), true);
  const parts = [front, back];
  const edge = (fn, n) => {
    const A = [], B = [], C = [];
    for (let k = 0; k <= n; k++) { const [u, v] = fn(k / n); A.push(off(u, v, 1)); B.push(off(u, v, -1)); C.push(color(u, v, 0)); }
    return strip(A, B, C);
  };
  if (edges.includes('u0')) parts.push(edge((t) => [0, t], nv));
  if (edges.includes('u1')) parts.push(edge((t) => [1, 1 - t], nv));
  if (edges.includes('v1')) parts.push(edge((t) => [1 - t, 1], nu));
  return mergeGeometries(parts.map((g) => g.toNonIndexed()), false);
}

// ---------- dimensions (metres, ~real scale) ----------
const STEM_H = 0.42;           // height of flower base
const CUP_H = 0.088;           // petal length
const UP = new THREE.Vector3(0, 1, 0);

// ---------- palette (sRGB hex → linear) ----------
const SCARLET = lin('#e0401c');
const SCARLET_DEEP = lin('#c62e1c');
const ORANGE_OUT = lin('#ea5a22');
const GOLD = lin('#f4c430');
const BASE_DARK = lin('#3a2a12');
const BASE_YELLOW = lin('#d9a72a');
const LEAF = lin('#3f6f3a');
const LEAF_BLUE = lin('#577f55');
const LEAF_RIB = lin('#7a9d68');
const STEM_G = lin('#5b8a4f');
const ANTHER = lin('#2d2118');
const FILAMENT = lin('#2e2a1d');
const PISTIL = lin('#e9dc9a');

// ---------- petal ----------
function petal(phi, outer, jitter) {
  const R = outer ? 1.0 : 0.94;
  const W = outer ? 0.138 : 0.124;     // max arc width
  const L = CUP_H * (outer ? 1.0 : 0.97) * (1 + (jitter.len - 0.5) * 0.06);
  const tilt = (jitter.tilt - 0.5) * 0.12 + (outer ? 0.04 : -0.02);
  const radius = (v) => R * (0.007 + 0.04 * Math.sin(Math.PI * Math.pow(v, 0.7) * 0.8)) + tilt * v * v * 0.05 + (outer ? 0.006 : 0.002) * smooth(0.6, 1, v);
  const width = (v) => W * Math.pow(Math.sin(Math.PI * Math.min(0.999, Math.pow(v, 0.62))), 0.75) * (0.62 + 0.38 * smooth(0, 0.35, v)) + 0.004;

  const point = (u, v) => {
    const r = radius(v);
    const half = width(v) / (2 * Math.max(r, 0.004));
    const s = 2 * u - 1;
    const theta = phi + s * half;
    // cup: centre of petal bulges outward, rim rolls very slightly back at the tip
    const bulge = 0.0035 * (1 - s * s) * Math.sin(Math.PI * v);
    const roll = smooth(0.75, 1, v) * Math.abs(s) * 0.0025 * (outer ? 1 : 0.6);
    const wobble = 0.001 * Math.sin(5 * u + jitter.ph) * Math.sin(Math.PI * v) * (1 - smooth(0.7, 1, v));
    const rr = r + bulge + roll + wobble;
    return new THREE.Vector3(Math.cos(theta) * rr, STEM_H + 0.004 + v * L, Math.sin(theta) * rr);
  };
  const mid = (u, v) => {
    const e = 1e-3;
    const p = point(u, v);
    const du = point(Math.min(1, u + e), v).sub(point(Math.max(0, u - e), v));
    const dv = point(u, Math.min(1, v + e)).sub(point(u, Math.max(0, v - e)));
    const n = new THREE.Vector3().crossVectors(dv, du).normalize();
    // make n point outward from axis
    const radial = new THREE.Vector3(p.x, 0, p.z);
    if (n.dot(radial) < 0) n.negate();
    return { p, n };
  };
  const thick = (u, v) => 0.0007 + 0.0016 * (1 - Math.pow(2 * u - 1, 2)) * (1 - 0.6 * v);
  const color = (u, v, side) => {
    const s = Math.abs(2 * u - 1);
    // distance to rim in "width units": edge band ~5% of width, wider at the tip
    const rim = Math.max(smooth(0.83, 0.95, s), smooth(0.93, 0.99, v) * (0.5 + 0.5 * s));
    let body = side >= 0 ? mix(SCARLET, ORANGE_OUT, 0.35 + 0.3 * v) : mix(SCARLET_DEEP, SCARLET, smooth(0.1, 0.6, v));
    // subtle streak variation
    body = mix(body, SCARLET_DEEP, 0.12 * (0.5 + 0.5 * Math.sin(u * 23 + jitter.ph)) * (1 - v));
    if (side < 0) {
      // inner base blotch: dark centre ringed with yellow (typical Darwin hybrid)
      const blotch = 1 - smooth(0.08, 0.2, v);
      body = mix(body, BASE_YELLOW, smooth(0.12, 0.25, 0.3 - v) * 1.0);
      body = mix(body, BASE_DARK, blotch * (1 - s * 0.6));
    } else {
      body = mix(body, mix(STEM_G, BASE_YELLOW, 0.4), 1 - smooth(0.0, 0.12, v));
    }
    return mix(body, GOLD, rim);
  };
  const geo = shell(22, 34, mid, thick, color);
  return geo;
}

// ---------- stem ----------
const stemCurve = new THREE.CatmullRomCurve3([
  new THREE.Vector3(0, 0, 0),
  new THREE.Vector3(0.004, 0.12, 0.002),
  new THREE.Vector3(0.006, 0.26, -0.002),
  new THREE.Vector3(0.002, 0.36, -0.001),
  new THREE.Vector3(0, STEM_H + 0.006, 0),
]);
function stem() {
  const tubular = 72, radial = 14;
  const frames = stemCurve.computeFrenetFrames(tubular, false);
  const r = (t) => 0.0062 - 0.0012 * t + 0.0024 * smooth(0.93, 1, t); // thickens into receptacle
  const g = surface(radial, tubular, (u, v) => {
    const p = stemCurve.getPointAt(v);
    const N = frames.normals[Math.round(v * tubular)], B = frames.binormals[Math.round(v * tubular)];
    const a = u * Math.PI * 2;
    const rr = r(v) * (1 + 0.04 * Math.sin(3 * a));
    return {
      p: p.clone().addScaledVector(N, Math.cos(a) * rr).addScaledVector(B, Math.sin(a) * rr),
      c: mix(STEM_G, LEAF_BLUE, 0.25 + 0.2 * Math.sin(v * 9)),
    };
  }, true);
  return g;
}

// ---------- leaf ----------
function leaf(angle, len, maxW, lift, droop, twist) {
  const dir = new THREE.Vector3(Math.cos(angle), 0, Math.sin(angle));
  const side = new THREE.Vector3(-Math.sin(angle), 0, Math.cos(angle));
  const centre = (v) => {
    // rises along the stem, then arches outward and droops at the tip
    const up = len * (lift * Math.sin(v * Math.PI * 0.5) - droop * v * v * v);
    const out = len * (0.012 + 0.32 * Math.pow(v, 1.6));
    return dir.clone().multiplyScalar(out + 0.007).add(new THREE.Vector3(0, 0.002 + up, 0));
  };
  const width = (v) => maxW * Math.pow(Math.sin(Math.PI * Math.min(1, Math.pow(v, 0.55) * 0.999)), 0.9) * (1 - 0.35 * v) + 0.001;
  const point = (u, v) => {
    const c = centre(v);
    const t = centre(Math.min(1, v + 0.01)).sub(centre(Math.max(0, v - 0.01))).normalize();
    const tw = twist * v;
    const s = side.clone().applyAxisAngle(t, tw);
    const n = new THREE.Vector3().crossVectors(t, s).normalize();
    const x = 2 * u - 1;
    // base of the leaf wraps around the stem
    const wrap = 1 - smooth(0, 0.12, v);
    const w = width(v);
    const fold = Math.abs(x) * w * 0.32 * (1 - 0.5 * v); // V-shaped midrib channel
    const curl = x * x * w * 0.18 * smooth(0.5, 1, v);
    const p = c.clone().addScaledVector(s, x * w * (1 - wrap * 0.4)).addScaledVector(n, fold + curl + wrap * Math.abs(x) * 0.006);
    return { p, n };
  };
  const mid = (u, v) => {
    const e = 1e-3;
    const { p } = point(u, v);
    const du = point(Math.min(1, u + e), v).p.sub(point(Math.max(0, u - e), v).p);
    const dv = point(u, Math.min(1, v + e)).p.sub(point(u, Math.max(0, v - e)).p);
    return { p, n: new THREE.Vector3().crossVectors(du, dv).normalize() };
  };
  const thick = (u, v) => 0.0012 * (1 - 0.6 * Math.pow(2 * u - 1, 2)) * (1 - 0.5 * v) + 0.0003;
  const color = (u, v, sideFlag) => {
    const x = Math.abs(2 * u - 1);
    let c = mix(LEAF, LEAF_BLUE, 0.35 + 0.25 * Math.sin(v * 5 + angle));
    c = mix(c, LEAF_RIB, (1 - smooth(0, 0.08, x)) * 0.6);
    if (sideFlag < 0) c = mix(c, LEAF_BLUE, 0.3);
    return mix(c, lin('#3e6a3d'), smooth(0.85, 1, x) * 0.4);
  };
  return shell(14, 40, mid, thick, color);
}

// ---------- stamens & pistil ----------
function lathe(profile, segs, color) {
  const pts = profile.map(([r, y]) => new THREE.Vector2(r, y));
  const g = new THREE.LatheGeometry(pts, segs);
  const n = g.attributes.position.count;
  const col = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { const c = color(g.attributes.position.getY(i)); col.set([c.r, c.g, c.b], i * 3); }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.deleteAttribute('uv');
  return g;
}
function centreParts() {
  const parts = [];
  const base = STEM_H + 0.004;
  // pistil: ovary + three-lobed stigma
  const pistil = lathe([[0.0001, 0], [0.0036, 0.002], [0.0042, 0.012], [0.0034, 0.022], [0.0026, 0.026], [0.0052, 0.029], [0.0044, 0.032], [0.0001, 0.0325]], 18,
    (y) => mix(lin('#bfd08a'), PISTIL, smooth(0.01, 0.028, y)));
  pistil.translate(0, base, 0);
  parts.push(pistil);
  // six stamens
  for (let k = 0; k < 6; k++) {
    const a = (k / 6) * Math.PI * 2 + Math.PI / 6;
    const fil = lathe([[0.0001, 0], [0.0011, 0.001], [0.0007, 0.014], [0.0001, 0.0145]], 8, () => FILAMENT);
    const anther = lathe([[0.0001, 0], [0.0012, 0.002], [0.0014, 0.007], [0.0010, 0.011], [0.0001, 0.012]], 10, () => ANTHER);
    anther.translate(0, 0.0135, 0);
    const st = mergeGeometries([fil.toNonIndexed(), anther.toNonIndexed()]);
    st.rotateZ(-0.18); // lean outward
    st.rotateY(-a);
    st.translate(Math.cos(a) * 0.0068, base + 0.001, Math.sin(a) * 0.0068);
    parts.push(st);
  }
  const g = mergeGeometries(parts.map((p) => (p.index ? p.toNonIndexed() : p)));
  g.computeVertexNormals();
  return g;
}

// ---------- assemble ----------
const meshes = [];
for (let k = 0; k < 3; k++) {
  const j = { len: rand(), tilt: rand(), ph: rand() * 6 };
  meshes.push({ name: `PetalOuter_${k + 1}`, geo: petal((k / 3) * Math.PI * 2 + (rand() - 0.5) * 0.08, true, j), mat: 'petal' });
}
for (let k = 0; k < 3; k++) {
  const j = { len: rand(), tilt: rand(), ph: rand() * 6 };
  meshes.push({ name: `PetalInner_${k + 1}`, geo: petal((k / 3) * Math.PI * 2 + Math.PI / 3 + (rand() - 0.5) * 0.08, false, j), mat: 'petal' });
}
meshes.push({ name: 'Stamens_Pistil', geo: centreParts(), mat: 'centre' });
meshes.push({ name: 'Stem', geo: stem(), mat: 'stem' });
meshes.push({ name: 'Leaf_1', geo: leaf(0.3, 0.30, 0.050, 0.62, 0.55, 0.5), mat: 'leaf' });
meshes.push({ name: 'Leaf_2', geo: leaf(2.45, 0.26, 0.044, 0.70, 0.62, -0.6), mat: 'leaf' });
meshes.push({ name: 'Leaf_3', geo: leaf(4.25, 0.20, 0.036, 0.85, 0.35, 0.35), mat: 'leaf' });

// ---------- export via glTF-Transform ----------
const doc = new Document();
const buffer = doc.createBuffer();
const sheenExt = doc.createExtension(KHRMaterialsSheen);
const mats = {
  petal: doc.createMaterial('AdRem_Petal').setBaseColorFactor([1, 1, 1, 1]).setRoughnessFactor(0.48).setMetallicFactor(0).setDoubleSided(false)
    .setExtension('KHR_materials_sheen', sheenExt.createSheen().setSheenColorFactor([1.0, 0.55, 0.3]).setSheenRoughnessFactor(0.45)),
  centre: doc.createMaterial('AdRem_Centre').setRoughnessFactor(0.7).setMetallicFactor(0),
  stem: doc.createMaterial('AdRem_Stem').setRoughnessFactor(0.42).setMetallicFactor(0),
  leaf: doc.createMaterial('AdRem_Leaf').setRoughnessFactor(0.5).setMetallicFactor(0)
    .setExtension('KHR_materials_sheen', sheenExt.createSheen().setSheenColorFactor([0.18, 0.26, 0.2]).setSheenRoughnessFactor(0.7)),
};
const scene = doc.createScene('AdRem');
const root = doc.createNode('Tulip_AdRem');
scene.addChild(root);
const bloom = doc.createNode('Bloom');
root.addChild(bloom);
let tris = 0;
for (const m of meshes) {
  const g = m.geo.index ? m.geo : m.geo; // non-indexed is fine; weld() will index
  const pos = g.attributes.position.array, nor = g.attributes.normal.array, col = g.attributes.color.array;
  const count = g.attributes.position.count;
  const col4 = new Float32Array(count * 4);
  for (let i = 0; i < count; i++) { col4[i * 4] = col[i * 3]; col4[i * 4 + 1] = col[i * 3 + 1]; col4[i * 4 + 2] = col[i * 3 + 2]; col4[i * 4 + 3] = 1; }
  const prim = doc.createPrimitive()
    .setAttribute('POSITION', doc.createAccessor().setType('VEC3').setArray(new Float32Array(pos)).setBuffer(buffer))
    .setAttribute('NORMAL', doc.createAccessor().setType('VEC3').setArray(new Float32Array(nor)).setBuffer(buffer))
    .setAttribute('COLOR_0', doc.createAccessor().setType('VEC4').setArray(col4).setBuffer(buffer))
    .setMaterial(mats[m.mat]);
  if (g.index) prim.setIndices(doc.createAccessor().setType('SCALAR').setArray(new Uint32Array(g.index.array)).setBuffer(buffer));
  tris += (g.index ? g.index.count : count) / 3;
  const node = doc.createNode(m.name).setMesh(doc.createMesh(m.name).addPrimitive(prim));
  (m.name.startsWith('Petal') || m.name.startsWith('Stamens') ? bloom : root).addChild(node);
}

await MeshoptEncoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder });
await doc.transform(weld(), dedup(), prune(), meshopt({ encoder: MeshoptEncoder, level: 'medium' }));
mkdirSync('public/models', { recursive: true });
await io.write('public/models/ad-rem.glb', doc);
console.log(`ad-rem.glb written: ${meshes.length} meshes, ~${Math.round(tris)} triangles, ${(statSync('public/models/ad-rem.glb').size / 1024).toFixed(1)} KB`);
