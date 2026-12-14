function idAaa(x, op, n) {
  const k = String(x);
  const s = "369".includes(k) ? "369" : "417582".includes(k) ? "417582" : null;
  const d = op === "#" ? 1 : op === "b" ? -1 : 0;
  if (!s || d === 0 || k.length !== 1 || n < 0) return null;
  const i = s.indexOf(k);
  const m = ((i + d * n) % s.length + s.length) % s.length;
  return Number(s[m]);
}

function idAab(x, n) {
  const k = String(x);
  const isA = "369".includes(k);
  const isB = "417582".includes(k);
  const max = isA ? 10 : isB ? 19 : 0;
  if (max === 0 || n < 1 || n > max) return false;
  return true;
}

function idAac(s) {
  const c = Math.max(0, Math.min(100, s));
  const l = c === 100 ? "N" : c > 49 ? "T" : c > 0 ? "F" : "S";
  return `SFTN(${l})\n`;
}

function idAad(v, st) {
  if (st === "r") return `${v}r-recognizing`;
  if (st === "c") return `${v}c-changing`;
  return "neutral";
}

function idAae(b, w) {
  if (b < 1 || b > 9 || w < 1 || w > 9) return false;
  const left = b === 1 ? 9 : b - 1;
  const right = b === 9 ? 1 : b + 1;
  return w === left || w === right;
}

function idAaf(inst, n1, n2) {
  if (!inst) return "";
  const d = ["so8", "so9", "sx1", "sp2", "sp3", "sp4", "sx5", "sx6", "so7"];
  const list = [];
  const c1 = `${inst}${n1}`;
  const c2 = `${inst}${n2}`;
  if (d.includes(c1)) list.push(c1);
  if (d.includes(c2) && c2 !== c1) list.push(c2);
  return list.length > 0 ? ` CTYPD (${list.join("+")}) ||` : "";
}

function idAal(a, b) {
  const n1 = String(a).replace("N", "");
  const n2 = String(b).replace("N", "");
  const g = ["378", "126", "459"].find(s => s.includes(n1));
  return Boolean(g && g.includes(n2));
}

function idAag(raw) {
  const m = raw.match(/^(N?\d)(x?)([PQ])(x?)(N?\d)([rc]?)$/);
  if (!m) return null;
  if (!idAal(m[1], m[5])) return null;
  const target = m[5];
  const st = m[6];
  const batsu = (m[2] || m[4]) ? `${m[2]}${m[3]}${m[4]}` : "";
  return {
    text: ` || prismStat: ${m[1]}${m[3]}${target}(${idAad(target, st)})`,
    batsu
  };
}

function idAah(raw, baseRes) {
  const m = raw.match(/^g(b?)(\d+)([rc]?)$/);
  if (!m) return null;
  const op = m[1] === "b" ? "b" : "#";
  const step = Number(m[2]);
  if (step < 1 || step > 5) return null;
  const gRes = idAaa(baseRes, op, step);
  if (gRes === null) return null;
  const st = m[3];
  return ` grwRslt: E${gRes}/N${gRes}(${idAad(gRes, st)}) ||`;
}

function idAai(raw) {
  const m = raw.match(/^m(\d+)$/);
  if (!m) return null;
  const val = Number(m[1]);
  if (val < 1 || val > 10) return null;
  return ` mgnDflcty (m${val}) ||`;
}

function idAaj(rawParams, baseRes) {
  if (!rawParams) return { prism: "", grw: "", mgn: "", s: 100, batsu: "" };
  const parts = rawParams.split(",").map(p => p.trim()).filter(Boolean);
  let prism = "";
  let grw = "";
  let mgn = "";
  let s = 100;
  let batsu = "";

  for (const p of parts) {
    if (/^s\d+$/.test(p)) {
      s = Number(p.slice(1));
    } else if (p.startsWith("m")) {
      const res = idAai(p);
      if (!res) return null;
      mgn = res;
    } else if (p.startsWith("g")) {
      const res = idAah(p, baseRes);
      if (!res) return null;
      grw = res;
    } else if (p.includes("P") || p.includes("Q")) {
      const res = idAag(p);
      if (!res) return null;
      prism = res.text;
      batsu = res.batsu;
    } else {
      return null;
    }
  }
  return { prism, grw, mgn, s, batsu };
}

function idAak(expr, defaultS = 100) {
  const re = /^(sp|so|sx|N)?(\d)(?:(x?)w(x?)(N?\d)([rc]?))?(x?)([#b])(x?)(N?\d+)([rc]?)(?:\(([^)]+)\))?$/;
  const m = String(expr).match(re);
  if (!m) return null;

  const prefix = m[1] || "";
  const baseNum = Number(m[2]);
  const inst = (prefix === "sp" || prefix === "so" || prefix === "sx") ? prefix : "";

  const hasWing = Boolean(m[5]);
  const wX1 = m[3] || "";
  const wX2 = m[4] || "";
  const wTarget = m[5] || "";
  const wSt = m[6] || "";

  const tX1 = m[7] || "";
  const tOp = m[8];
  const tX2 = m[9] || "";
  const tRawRight = m[10];
  const tSt = m[11] || "";
  const rawParams = m[12] || "";

  if (hasWing) {
    const wNum = Number(wTarget.replace("N", ""));
    if (!idAae(baseNum, wNum)) return null;
  }

  const rIsN = tRawRight.startsWith("N");
  const rNum = Number(tRawRight.replace("N", ""));
  const resNum = idAaa(baseNum, tOp, rNum);
  if (resNum === null || !idAab(baseNum, rNum)) return null;

  const mainRes = `${rIsN ? "N" : "E"}${resNum}`;
  const params = idAaj(rawParams, resNum);
  if (!params) return null;

  const finalS = rawParams.includes("s") ? params.s : defaultS;
  const cVal = Math.max(0, Math.min(100, finalS));

  const wgsText = hasWing ? ` || wgsStat: w${wTarget}(${idAad(wTarget, wSt)})` : "";
  const trnText = ` || trnspoStat: ${tOp}${tRawRight}(${idAad(tRawRight, tSt)})`;

  const batsuList = [];
  if (hasWing && (wX1 || wX2)) batsuList.push(`${wX1}w${wX2}`);
  if (tX1 || tX2) batsuList.push(`${tX1}${tOp}${tX2}`);
  if (params.batsu) batsuList.push(params.batsu);
  const batsuText = batsuList.length > 0 ? ` batsu (${batsuList.join(".")}) ||` : "";

  const ctypdText = idAaf(inst, baseNum, resNum);

  const line1 = idAac(cVal);
  const line2 = `${expr} = ${mainRes}${params.prism}${wgsText}${trnText}`;
  const line3 = `\nstatNow: s${cVal} ||${params.grw}${batsuText}${ctypdText}${params.mgn}`;

  return `${line1}\n${line2}\n${line3}`;
}

function idAakSingle(expr, defaultS = 100) {
  let cleanExpr = String(expr).trim();
  let actor = "";

  const actorMatch = cleanExpr.match(/^(.+?)\s+(\S+)$/u);
  if (actorMatch) {
    actor = actorMatch[1];
    cleanExpr = actorMatch[2].trim();
  }

  let parseExpr = cleanExpr;

    const pqMatch = parseExpr.match(/^((N?\d)x?[PQ]x?N?\d[rc]?)(?:\(([^)]+)\))?$/);
  if (pqMatch) {
    const prismPart = pqMatch[1];
    const basePart = pqMatch[2];
    const extraParams = pqMatch[3] ? `,${pqMatch[3]}` : "";
    parseExpr = `${basePart}(${prismPart}${extraParams})`;
  } else {
    const gShortMatch = parseExpr.match(/^((?:sp|so|sx)?N?\d)(g\d+[rc]?)$/);
    if (gShortMatch) {
      parseExpr = `${gShortMatch[1]}(${gShortMatch[2]})`;
    }
  }

  const re = /^(sp|so|sx)?(N?)(\d)(?:(x?)w(x?)(N?\d)([rc]?))?(?:(x?)([#b])(x?)(N?\d+)([rc]?))?(?:\(([^)]+)\))?$/;
  const m = parseExpr.match(re);
  if (!m) return null;

  const inst = m[1] || "";
  const basePrefix = m[2] || "";
  const baseNum = Number(m[3]);

  const hasWing = Boolean(m[6]);
  const wX1 = m[4] || "";
  const wX2 = m[5] || "";
  const wTarget = m[6] || "";
  const wSt = m[7] || "";

  const hasTrn = Boolean(m[9]);
  const tX1 = m[8] || "";
  const tOp = m[9] || "";
  const tX2 = m[10] || "";
  const tRawRight = m[11] || "";
  const tSt = m[12] || "";
  const rawParams = m[13] || "";

  if (hasWing) {
    const wNum = Number(wTarget.replace("N", ""));
    if (!idAae(baseNum, wNum)) return null;
  }

  let resNum = baseNum;
  let mainRes = `${basePrefix === "N" ? "N" : "E"}${baseNum}`;

  if (hasTrn) {
    const rIsN = tRawRight.startsWith("N");
    const rNum = Number(tRawRight.replace("N", ""));
    resNum = idAaa(baseNum, tOp, rNum);
    if (resNum === null || !idAab(baseNum, rNum)) return null;
    mainRes = `${rIsN ? "N" : "E"}${resNum}`;
  }

  const params = idAaj(rawParams, resNum);
  if (!params) return null;

  const finalS = rawParams.includes("s") ? params.s : defaultS;
  const cVal = Math.max(0, Math.min(100, finalS));

  const wgsText = hasWing ? ` || wgsStat: w${wTarget}(${idAad(wTarget, wSt)})` : "";
  const trnText = hasTrn ? ` || trnspoStat: ${tOp}${tRawRight}(${idAad(tRawRight, tSt)})` : "";

  const batsuList = [];
  if (hasWing && (wX1 || wX2)) batsuList.push(`${wX1}w${wX2}`);
  if (hasTrn && (tX1 || tX2)) batsuList.push(`${tX1}${tOp}${tX2}`);
  if (params.batsu) batsuList.push(params.batsu);
  const batsuText = batsuList.length > 0 ? ` batsu (${batsuList.join(".")}) ||` : "";

  const ctypdText = idAaf(inst, baseNum, resNum);

  const actorTag = actor ? `[${actor}] ` : "";
  const line1 = idAac(cVal);
  const line2 = `${actorTag}${cleanExpr} = ${mainRes}${params.prism}${wgsText}${trnText}`;
  const line3 = `\nstatNow: s${cVal} ||${params.grw}${batsuText}${ctypdText}${params.mgn}`;

  return `${line1}\n${line2}\n${line3}`;
}

function idAak(expr, defaultS = 100) {
  const raw = String(expr).trim();
  if (!raw.includes("---")) {
    return idAakSingle(raw, defaultS);
  }

  const steps = raw.split("---").map(s => s.trim()).filter(Boolean);
  if (steps.length === 0) return null;

  const blocks = [];

  for (let i = 0; i < steps.length; i++) {
    const current = steps[i];
    const evaluated = idAakSingle(current, defaultS);
    if (!evaluated) return null;

    if (i === 0) {
      blocks.push(`--- START from "${current}" --->\n\n${evaluated}`);
    } else {
      const prev = steps[i - 1];
      blocks.push(`--- THEN "${prev}" --- "${current}" --->\n\n${evaluated}`);
    }
  }

  blocks.push(`--- FINISH? --->`);
  return blocks.join("\n\n");
}

console.log(idAak("so7wxN8xbN4c(3PxN8r,g1r,s79,m8) --- sx8#2 --- Jamal sx8b2"));
console.log(idAak("sxN8w7#2(N3xPxN8r,gb2,m10)"));
console.log(idAak("7x#xN16(s40)"));
console.log(idAak("Jamal_udin 3Qx7"));
console.log(idAak("Boku&wo&kiitekure 3Qx7"));
console.log(idAak("まだ行こう sp9wxN8c(4QN9c)"));
console.log(idAak("もっと行こう sx9(N8xP3r,g1)"));
console.log(idAak("もっと行こう sx9(N8xP3r,g1)"));
console.log(idAak("끝까지 가보자 sx9(N8xP3r,g1)"));
console.log(idAak("Minna&ni&todoketai so7#N2c(N8QN3)"));

console.log(idAak("'まだ足りないよ!!' N8xQ3")); // Occam's Razor tips: Aslinya, ini kalo gak diringkas dan super kaku, jadinya malah sepanjang "console.log(idAak("'まだ足りないよ!!' sx3xwxN4r#xN7(N8xQ3,gb3,s20,m5)"));". Dan ruginya lagi, ketiadaan Occam's Razor justru beresiko tinggi men-generalisasi semua ungkapan "Mada tarinai yo!!" agar hanya memiliki satu notasi rumit itu saja. Gak mungkin kan? Makanya, gak bisa digeneralisir. 
console.log(idAak("'まだ足りないよ!!' sx3xwxN4r#xN7(N8xQ3,gb3,s20,m5)"));

console.log(idAak("'NJIRR, cepet bgt tangannya!?' sx8(8PN3) --- ALL&PERFECT sx8(8QN3c) --- 'WOOO!!' sx8#4c(N8QN3c)")); // Occam's Razor enak juga. Emang kurang comfort sih kalo harus nulis g/gb tiap saat. Soalnya overkill banget, biasanya untuk memuji bakat secara berlebihan aja itu. 

// Gersawa Labs, Karin-717938-9961. 
// 花梨かりん • AndFeel Code. 