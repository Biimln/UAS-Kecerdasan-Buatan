// Pengujian otomatis PC Doctor (jalankan: node tests/test.js)
// Nilai "expected" dihitung manual dengan rumus CF, bukan dari keluaran program.
const fs = require("fs");
const path = require("path");
const vm = require("vm");

// Memuat berkas browser ke satu konteks agar fungsi dapat diuji di Node
const ctx = {};
vm.createContext(ctx);
["data.js", "forward-chaining.js", "certainty-factor.js"].forEach(file => {
    const code = fs.readFileSync(path.join(__dirname, "..", file), "utf8");
    vm.runInContext(code, ctx, { filename: file });
});

const scenarios = [
    { id: "S1", input: ["G07", "G08"],
      expected: { K03: 0.85 } },
    { id: "S2", input: ["G01", "G03", "G13"],
      expected: { K05: 0.80 + 0.75 * (1 - 0.80) } },          // 0.95
    { id: "S3", input: ["G09", "G10"],
      expected: { K07: 0.95 } },
    { id: "S4", input: ["G05", "G06", "G15"],
      expected: { K04: 0.85 + 0.75 * (1 - 0.85) } },          // 0.9625
    { id: "S5", input: ["G04", "G11", "G15"],
      expected: { K08: 0.75 + 0.70 * (1 - 0.75) } },          // 0.925
    { id: "S6", input: ["G01", "G02", "G03", "G05"],
      expected: { K06: 0.80 + 0.70 * (1 - 0.80), K01: 0.80, K05: 0.75 } },
    { id: "S7", input: [], expected: {} },
    { id: "S8", input: ["G04"], expected: {} }
];

let failed = 0;
scenarios.forEach(s => {
    const fc = ctx.forwardChaining(s.input);
    const cf = ctx.calculateCertaintyFactor(fc.activeRules);
    const actual = {};
    cf.forEach(r => { actual[r.code] = r.cf; });

    const codes = new Set([...Object.keys(s.expected), ...Object.keys(actual)]);
    let ok = true;
    codes.forEach(c => {
        if (s.expected[c] === undefined || actual[c] === undefined ||
            Math.abs(s.expected[c] - actual[c]) > 1e-9) ok = false;
    });
    if (!ok) failed++;

    console.log(`${s.id} [${s.input.join(",") || "-"}] aturan aktif: ` +
        `${fc.activeRules.map(r => r.code).join(",") || "-"} | hasil: ` +
        (cf.map(r => `${r.code}=${(r.cf * 100).toFixed(2)}%(${Math.round(r.cf * 100)}%)`).join(" ") || "-") +
        ` | ${ok ? "LULUS" : "GAGAL"}`);
});

// Pemeriksaan integritas basis pengetahuan
const kb = vm.runInContext("({ symptoms, damages, rules })", ctx);
const symCodes = kb.symptoms.map(x => x.code);
const dmgCodes = kb.damages.map(x => x.code);
kb.rules.forEach(r => {
    r.symptoms.forEach(g => { if (!symCodes.includes(g)) { failed++; console.log("Gejala tidak valid:", r.code, g); } });
    if (!dmgCodes.includes(r.damage)) { failed++; console.log("Kerusakan tidak valid:", r.code); }
});
console.log(`Basis pengetahuan: ${symCodes.length} gejala, ${kb.rules.length} aturan, ${dmgCodes.length} kerusakan`);
console.log(failed === 0 ? "SEMUA PENGUJIAN LULUS" : `${failed} PENGUJIAN GAGAL`);
process.exit(failed ? 1 : 0);
