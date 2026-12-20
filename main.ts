import * as fs from "fs";

type Cand = { text: string; score: number; why: string };

// 5 kandidat kalimat negosiasi balita, diuji satu per satu lawan kriteria judge.
// Konsep (tidak boleh diganti): anak mau tidur kalau boneka jerapahnya selesai PR,
// dan jerapah itu macet di angka 4 sejak waktu mandi.
const candidates: Cand[] = [
  {
    text: "I won't sleep until Gerald the giraffe finishes his homework — stuck on number 4 since bathtime.",
    score: 9,
    why: "suara balita nyata ('I won't sleep'), nama jerapah konkret (Gerald), angka 4, sejak bathtime; jeda sarkastis bikin ketawa sekali baca",
  },
  {
    text: "Bedtime waits — Sophie the giraffe is still on number 4 of her homework since bathtime.",
    score: 7,
    why: "spesifik dan segar, tapi kurang naluri balita yang langsung menolak tidur",
  },
  {
    text: "No night-night until Margot the giraffe finishes homework — stuck at number 4 since bathtime, she says.",
    score: 6,
    why: "lucu tapi agak panjang, dan 'she says' menambah nada dewasa",
  },
  {
    text: "Sleep is on hold: Poppy the giraffe hasn't finished homework, stuck on number 4 since bathtime.",
    score: 7,
    why: "visual kuat, tapi 'on hold' terlalu bahasa kantoran untuk balita",
  },
  {
    text: "I won't close my eyes until Jules the giraffe finishes his homework — number 4 since bathtime, still stuck.",
    score: 8,
    why: "nyata dan spesifik, tapi ritme akhir agak kaku",
  },
];

function checks(text: string): string[] {
  const c: string[] = [];
  if (text.length <= 110) c.push("panjang <= 110 OK");
  else c.push("melebihi 110");
  if (/sleep|bedtime|night-night/i.test(text)) c.push("subjek negosiasi tidur jelas");
  else c.push("subjek tidur belum jelas");
  if (/Gerald|Sophie|Margot|Poppy|Jules/i.test(text)) c.push("nama jerapah ada");
  else c.push("nama jerapah belum ada");
  if (/number 4| 4 | 4\./i.test(text)) c.push("angka 4 ada");
  else c.push("angka 4 belum ada");
  if (/bathtime|bath time/i.test(text)) c.push("sejak bathtime ada");
  else c.push("sejak bathtime belum ada");
  if (!/\n/.test(text)) c.push("satu baris OK");
  else c.push("lebih dari satu baris");
  return c;
}

console.log("Uji 5 kandidat lawan kriteria judge:\n");
for (const cand of candidates) {
  console.log(`Skor ${cand.score} | ${cand.text.length} karakter | ${cand.text}`);
  console.log(`  Catatan: ${cand.why}`);
  console.log(`  Cek otomatis: ${checks(cand.text).join("; ")}\n`);
}

// Winner is funny because a toddler treats a stuffed giraffe's unfinished math homework (stuck on 4 since bathtime) as a valid bedtime excuse — dead-serious kid logic.
const winner = candidates.reduce((best, c) => (c.score > best.score ? c : best), candidates[0]);

const outDir = "/output";
const outPath =
  fs.existsSync(outDir) && fs.statSync(outDir).isDirectory()
    ? `${outDir}/entry.txt`
    : "./entry.txt";
fs.writeFileSync(outPath, winner.text, "utf8");

console.log("=== PEMENANG ===");
console.log(winner.text);
console.log(`Jumlah karakter: ${winner.text.length}`);
console.log(`Disimpan di: ${outPath}`);
