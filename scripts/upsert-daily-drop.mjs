import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(scriptDir, "..");
const dropsPath = path.join(rootDir, "data", "drops.json");
const dateArg = process.argv.find((arg) => arg.startsWith("--date="));
const targetDate = dateArg ? dateArg.slice("--date=".length) : localIsoDate(new Date());
const titles = ["Wire ISF Node Pulse", "Dashboard Feedback Source", "Compiled Wire Bloom", "Patch Grid Tunnel", "Envelope Ring Mixer"];
const copyLines = [
  "Resolume WireでSourceとして組み、Arena/Avenueへ読み込むためのVJループ。",
  "Wireのノード制御とISF Nodeを併用し、販売用レンダーへ展開しやすいループ素材。",
  ".wired制作から.cwired配布までを見据えた、Resolume向けライブパッチサンプル。",
];
const whyLines = [
  "WireはFFGLプラグイン制作とは別ルートで、Resolume内のSource/Effect/Mixerをノードベースで作れる。",
  "公式ドキュメントではWireパッチをArena/Avenue側で扱えるため、VJサイトの試聴と販売データへの導線を分けやすい。",
  "ISF Nodeを使うと既存のGLSL/ISF資産をWireのDashboard入力やFeedback構成に接続しやすい。",
];

const data = JSON.parse(await fs.readFile(dropsPath, "utf8"));
if (data.drops.find((drop) => drop.date === targetDate)) {
  console.log(`Daily drop already exists: ${targetDate}`);
  process.exit(0);
}

const seed = hash(targetDate);
const hueA = fract(seed * 0.0217);
const hueB = fract(hueA + 0.43);
data.drops.unshift({
  date: targetDate,
  title: titles[seed % titles.length],
  loopSeconds: [8, 12, 16, 20][seed % 4],
  palette: [...hsv(hueA, 0.74, 0.96), ...hsv(hueB, 0.62, 0.92)],
  copy: copyLines[seed % copyLines.length],
  why: whyLines[seed % whyLines.length],
});
data.drops.sort((a, b) => b.date.localeCompare(a.date));
await fs.writeFile(dropsPath, `${JSON.stringify(data, null, 2)}\n`);
console.log(`Added daily drop: ${targetDate}`);

function localIsoDate(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function hash(value) {
  let out = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    out ^= value.charCodeAt(i);
    out = Math.imul(out, 16777619);
  }
  return Math.abs(out);
}

function fract(value) {
  return value - Math.floor(value);
}

function hsv(h, s, v) {
  const i = Math.floor(h * 6);
  const f = h * 6 - i;
  const p = v * (1 - s);
  const q = v * (1 - f * s);
  const t = v * (1 - (1 - f) * s);
  const table = [[v, t, p], [q, v, p], [p, v, t], [p, q, v], [t, p, v], [v, p, q]];
  return table[i % 6].map((n) => Number(n.toFixed(3)));
}
