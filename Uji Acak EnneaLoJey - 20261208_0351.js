class EnneaLoJeyCalculator {
    constructor() {
        this.cyA = [3, 6, 9];
        this.cyB = [4, 1, 7, 5, 8, 2];
        this._buildRegex();
    }

    /**
     * Membangun RegEx modular yang rapi, terstruktur, dan tanpa pengulangan berlebih.
     */
    _buildRegex() {
        // 1. Subtipe Insting (opsional, tidak diikuti E/e)
        const instinct = `(?:sp|sx|so)(?![Ee])`;

        // 2. Core Type & Wing (mendukung awalan N, E/e, dan batsu 'x')
        const wing = `(?:` +
            `[Ee]?x?[1-9]|` +
            `N?1(?:x?wx?N?[92])?|N?2(?:x?wx?N?[13])?|N?3(?:x?wx?N?[24])?|` +
            `N?4(?:x?wx?N?[35])?|N?5(?:x?wx?N?[46])?|N?6(?:x?wx?N?[57])?|` +
            `N?7(?:x?wx?N?[68])?|N?8(?:x?wx?N?[79])?|N?9(?:x?wx?N?[81])?` +
        `)`;

        // 3. Operasi Siklus (# / b) & Status (r = recognize, c = change)
        const cycleOp = `(?:[rc]?x?(?:b|#)x?N?\\d+[rc]?|[rc])`;

        // 4. Pasangan Prism (P / Q) + dukungan N opsional dan trailing [rc]
        const opPQ = `x?[PQ]x?N?`;
        const prism = `(?:` +
            `N?3${opPQ}[78]|N?[78]${opPQ}3|` +
            `N?9${opPQ}[45]|N?[45]${opPQ}9|` +
            `N?6${opPQ}[12]|N?[12]${opPQ}6` +
        `)[rc]?`;

        // 5. Growth (g / gb max 5 tanpa N) & Margin (m) dengan dukungan mr, mc, rm, cm
        const growthPart = `[rc]?g(?:b)?[rc]?[1-5][rc]?`;
        const marginPart = `[rc]?m[rc]?x?b?\\d+[rc]?`;
        const growthOrMod = `(?:${growthPart}|${marginPart})`;

        // 6. Grup Argumen dalam Kurung (...)
        const innerArg = `(?:${prism}|${growthOrMod})`;
        const parenGroup = `\\(${innerArg}(?:\\s*,\\s*${innerArg})*\\)`;

        // 7. Satu Entri Lengkap dengan Named Capturing Groups
        const entry = 
            `(?<instinct>${instinct})?` +
            `(?<base>${wing})` +
            `(?<cycleOp>${cycleOp})?` +
            `(?:\\((?<args>${innerArg}(?:\\s*,\\s*${innerArg})*)\\))?`;

        // RegEx untuk memvalidasi dan membedah satu entri tunggal
        this.entryRegex = new RegExp(`^${entry}$`);

        // RegEx untuk memvalidasi keseluruhan chain (dipisah '---')
        const rawEntry = `(?:${instinct})?${wing}(?:${cycleOp})?(?:${parenGroup})?`;
        this.chainRegex = new RegExp(`^(?:\\s*---\\s*)?${rawEntry}(?:\\s+---\\s+${rawEntry})*$`);
    }

    _normalize(node) {
        if (typeof node === 'string') {
            const match = node.match(/(\d+)/);
            if (match) return parseInt(match[1], 10);
        }
        return Number(node);
    }

    _getCycle(nodeNum) {
        if (this.cyA.includes(nodeNum)) return this.cyA;
        if (this.cyB.includes(nodeNum)) return this.cyB;
        throw new Error(`Node ${nodeNum} tidak valid dalam cyA atau cyB.`);
    }

    /**
     * Mem-parse string notasi lengkap seperti "so8w7bN10c(N8PN3)" atau chain "sp4 --- sx4#x13(6Qx1r,mr13)"
     */
    parseNotation(notationStr) {
        const trimmed = notationStr.trim();
        if (!this.chainRegex.test(trimmed)) {
            throw new Error(`Format notasi EnneaLoJey tidak valid: "${notationStr}"`);
        }

        // Pisahkan jika berbentuk chain '---'
        const tokens = trimmed
            .replace(/^\s*---\s*/, '')
            .split(/\s+---\s+/)
            .filter(Boolean);

        return tokens.map(token => this._evaluateSingleEntry(token));
    }

    /**
     * Mengevaluasi satu entri tunggal dan menghitung pergeseran siklusnya
     */
    _evaluateSingleEntry(token) {
        const match = token.match(this.entryRegex);
        if (!match || !match.groups) {
            throw new Error(`Gagal membedah entri: "${token}"`);
        }

        const { instinct = null, base, cycleOp = null, args = null } = match.groups;

        // Ambil angka core utama (misal dari "N8w9r" atau "E4" -> 8 atau 4)
        const coreMatch = base.match(/^(?:[Ee]?x?|N?)([1-9])/);
        const startNum = parseInt(coreMatch[1], 10);
        const startIsN = /^N/i.test(base);

        // Cek wing jika ada
        const wingMatch = base.match(/w(x?N?[1-9])/);
        const wing = wingMatch ? wingMatch[1] : null;

        // Parse argumen di dalam kurung (...)
        const parsedArgs = args
            ? args.split(',').map(s => s.trim())
            : [];

        // Cari apakah ada operasi growth g/gb di dalam argumen (mendukung flag r/c)
        let growthOpStr = null;
        const otherModifiers = [];

        for (const arg of parsedArgs) {
            const gMatch = arg.match(/^[rc]?(g(?:b)?)[rc]?([1-5])[rc]?$/);
            if (gMatch && !growthOpStr) {
                growthOpStr = `${gMatch[1]}${gMatch[2]}`;
            } else {
                otherModifiers.push(arg);
            }
        }

        // Jika tidak ada operasi siklus (# atau b), kembalikan hasil statis
        if (!cycleOp || !/[#b]/.test(cycleOp)) {
            return {
                raw: token,
                instinct,
                base,
                wing,
                statusFlags: cycleOp || null,
                calculation: null,
                modifiers: parsedArgs
            };
        }

        // Bedah operasi siklus: contoh "bxN10c" -> symbol: 'b', batsu: true, hasN: true, steps: 10
        const opMatch = cycleOp.match(/^([rc]?)(x?)([#b])(x?)(N?)(\d+)([rc]?)$/);
        const symbol = opMatch[3];
        const hasBatsu = !!(opMatch[2] || opMatch[4] || base.includes('x'));
        const hasOpN = !!opMatch[5];
        const steps = parseInt(opMatch[6], 10);

        const simpleOp = `${symbol}${hasOpN ? 'N' : ''}${steps}${growthOpStr ? `(${growthOpStr})` : ''}`;
        const calcResult = this.calculate(startIsN ? `N${startNum}` : startNum, simpleOp);

        return {
            raw: token,
            instinct,
            base,
            wing,
            hasBatsu,
            statusFlags: (opMatch[1] + opMatch[7]) || null,
            calculation: calcResult,
            modifiers: otherModifiers
        };
    }

    /**
     * Method inti perhitungan siklus (kompatibel penuh dengan v0.1)
     */
    calculate(start, opStr) {
        const match = opStr.match(/^([#b])(N?)(\d+)\s*\(?((?:g|gb)(\d+))\)?$/i) || 
                      opStr.match(/^([#b])(N?)(\d+)/i);
        
        if (!match) {
            throw new Error(`Format operasi tidak valid: ${opStr}`);
        }

        const symbol = match[1];
        const hasOpN = !!match[2];
        const steps = parseInt(match[3], 10);

        const growthPartRaw = match[4] || null;
        let growthType = null;
        let growthSteps = 0;

        if (growthPartRaw) {
            const gMatch = growthPartRaw.match(/^(g|gb)(\d+)$/i);
            if (gMatch) {
                growthType = gMatch[1].toLowerCase();
                growthSteps = parseInt(gMatch[2], 10);
            }
        }

        const formattedOp = growthPartRaw 
            ? `${symbol}${hasOpN ? 'N' : ''}${steps}(${growthType}${growthSteps})`
            : `${symbol}${hasOpN ? 'N' : ''}${steps}`;

        const startNum = this._normalize(start);
        const cycle = this._getCycle(startNum);
        const useN = hasOpN;

        const idx = cycle.indexOf(startNum);
        const rawPath = [startNum];
        const direction = symbol === '#' ? 1 : -1;
        let currentIdx = idx;

        for (let i = 0; i < steps; i++) {
            currentIdx = (currentIdx + direction + cycle.length) % cycle.length;
            rawPath.push(cycle[currentIdx]);
        }

        const path = rawPath.map(val => useN ? `N${val}` : val);
        const resultVal = cycle[currentIdx];
        const result = useN ? `N${resultVal}` : resultVal;

        let growthResultObj = null;

        if (growthPartRaw) {
            const growthCycle = this._getCycle(resultVal);
            const isGrowthCyA = growthCycle === this.cyA;
            
            if (isGrowthCyA && growthSteps > 2) {
                throw new Error(`Growth steps untuk cyA maksimal 2 (ditemukan: ${growthSteps})`);
            }
            if (!isGrowthCyA && growthSteps > 5) {
                throw new Error(`Growth steps untuk cyB maksimal 5 (ditemukan: ${growthSteps})`);
            }

            const growthIdx = growthCycle.indexOf(resultVal);
            const growthDir = growthType === 'g' ? 1 : -1;
            const rawGrowthPath = [resultVal];
            let currentGrowthIdx = growthIdx;

            for (let i = 0; i < growthSteps; i++) {
                currentGrowthIdx = (currentGrowthIdx + growthDir + growthCycle.length) % growthCycle.length;
                rawGrowthPath.push(growthCycle[currentGrowthIdx]);
            }

            const growthPath = rawGrowthPath; 
            const finalGrowthResult = growthPath[growthPath.length - 1];

            growthResultObj = {
                op: `${growthType}${growthSteps}`,
                path: growthPath,
                result: finalGrowthResult
            };
        }

        return {
            start: start,
            operation: formattedOp,
            path: path,
            result: result,
            growth: growthResultObj,
            resultVal: resultVal
        };
    }
}
// ============================================================================// CONTOH PENGUJIAN DENGAN NOTASI NYATA DARI DOKUMENTASI// ============================================================================
const calc = new EnneaLoJeyCalculator();
const samples = [
    "so8w7bN10c(N8PN3)",
    "spN6bx7(2xP6) --- sp4bx13(6xQx2,m13) --- sx4#x13(6Qx1r,mr13) --- sp4(4QN9)",
    "N8w9r(g2)",
    "so1(1QN6r)",
    "sxN8bN2(N8xQ3r)",
    "sp5#N1(gb2)"
];
for (const sample of samples) {
    console.log(`\n=== INPUT: ${sample} ===`);
    const parsedChain = calc.parseNotation(sample);
    parsedChain.forEach((item, i) => {
        console.log(`  [${i + 1}] Raw: ${item.raw} | Instinct: ${item.instinct || '-'} | Base: ${item.base} | Batsu: ${item.hasBatsu || false}`);
        if (item.calculation) {
            const c = item.calculation;
            console.log(`      -> Calc: ${c.start}${c.operation} => Result: ${c.result} (Path: ${c.path.join(' -> ')})`);
            if (c.growth) {
                console.log(`      -> Growth (${c.growth.op}): => ${c.growth.result} (Path: ${c.growth.path.join(' -> ')})`);
            }
        }
        if (item.modifiers.length > 0) {
            console.log(`      -> Modifiers/Prism: [${item.modifiers.join(', ')}]`);
        }
    });
}

// Gersawa Labs, Karin-717938-9961. 