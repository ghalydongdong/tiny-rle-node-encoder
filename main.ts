import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const [first] = readdirSync("/input").sort();
const raw = readFileSync(join("/input", first), "utf8");
const lines = raw.split("\n");

const encode = (s) =>
  s.replace(/(.)\1*/g, (run) => `${run.length}${run[0]}`);

const outName = first.replace(/\.in$/, ".out");
writeFileSync(join("/output", outName), lines.map(encode).join("\n"));
