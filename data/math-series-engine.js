/**
 * Engine Deret Angka & Pola Bilangan (Browser-Safe & Node-Safe Pure ES Module)
 * Menyediakan:
 * 1. generateStaticMathSeriesQuestions(seed): 60 soal terkurasi deterministik
 * 2. generateDynamicMathSeriesQuestions(count, seed, excludePrompts): generator
 *    tak terbatas real-time dengan parameter acak & perhitungan 100% akurat.
 */

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export function buildDeretHtml(terms, instructionLabel = 'Lanjutkan deret angka berikut:') {
  const chips = terms
    .map((n) => `<span class="series-num">${escapeHtml(n)}</span>`)
    .join('<span class="series-sep">,</span>');
  return `
        <div class="vocab-prompt-block">
          <span class="vocab-label">${escapeHtml(instructionLabel)}</span>
          <div class="series-row">
            ${chips}<span class="series-sep">,</span><span class="series-num series-blank">...</span>
          </div>
        </div>
      `.trim();
}

function createRng(seed = 20261214) {
  let state = seed >>> 0;
  return () => {
    state += 0x6D2B79F5;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function randInt(rng, min, max) {
  return Math.floor(rng() * (max - min + 1)) + min;
}

function pick(rng, arr) {
  return arr[Math.floor(rng() * arr.length)];
}

function shuffleWithRng(arr, rng) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) return false;
  }
  return true;
}

function getPrimes(count) {
  const primes = [];
  let candidate = 2;
  while (primes.length < count) {
    if (isPrime(candidate)) primes.push(candidate);
    candidate++;
  }
  return primes;
}

const PRIMES_CACHE = getPrimes(80);

function formatSigned(n) {
  return n >= 0 ? `+${n}` : `${n}`;
}

function buildOptions(correctValue, preferredDistractors, rng) {
  const distractorSet = new Set();

  for (const val of preferredDistractors) {
    if (Number.isInteger(val) && val !== correctValue) {
      distractorSet.add(val);
    }
    if (distractorSet.size === 3) break;
  }

  const stepBase = Math.max(1, Math.round(Math.abs(correctValue) * 0.08));
  const fallbackOffsets = [1, -1, 2, -2, stepBase, -stepBase, 3, -3, 4, -4, 5, -5, 10, -10];
  for (const offset of fallbackOffsets) {
    if (distractorSet.size === 3) break;
    const candidate = correctValue + offset;
    if (candidate !== correctValue && !distractorSet.has(candidate)) {
      distractorSet.add(candidate);
    }
  }

  const rawOptions = [correctValue, ...Array.from(distractorSet).slice(0, 3)].map(String);
  const shuffled = shuffleWithRng(rawOptions, rng);
  const answerStr = String(correctValue);
  const answerIndex = shuffled.indexOf(answerStr);

  return {
    options: shuffled,
    answerIndex,
    answer: answerStr
  };
}

function buildQuestionObject({ id, terms, answerValue, distractors, explanation, patternName, source, rng }) {
  const { options, answerIndex, answer } = buildOptions(answerValue, distractors, rng);
  const prompt = `${terms.join(', ')}, ...`;

  return {
    id,
    type: 'deret',
    tag: 'Deret Angka & Pola Bilangan',
    pattern: patternName,
    prompt,
    promptHtml: buildDeretHtml(terms),
    options,
    answerIndex,
    answer,
    explanation,
    source
  };
}

// =========================================================================
// BUILDERS BERDASARKAN SPESIFIKASI (DIPAKE OLEH STATIC & DYNAMIC GENERATOR)
// =========================================================================

function makeArithmetic({ start, diff, len }) {
  const terms = Array.from({ length: len }, (_, i) => start + i * diff);
  const answerValue = start + len * diff;
  const last = terms[terms.length - 1];
  const dir = diff > 0 ? 'penjumlahan tetap' : 'pengurangan tetap';
  const stepText = terms
    .slice(0, -1)
    .map((t, i) => `${t} ${formatSigned(diff)} = ${terms[i + 1]}`)
    .join(', ');

  return {
    patternName: 'aritmetika_tetap',
    terms,
    answerValue,
    distractors: [
      answerValue + diff,
      answerValue - (diff > 0 ? 2 : -2),
      answerValue + (diff > 0 ? 1 : -1),
      answerValue - Math.sign(diff) * Math.max(3, Math.floor(Math.abs(diff) / 2))
    ],
    explanation: `Pola aritmetika dengan ${dir} (${formatSigned(diff)}): ${stepText}. Maka suku berikutnya adalah ${last} ${formatSigned(diff)} = ${answerValue}.`
  };
}

function makeSecondOrder({ start, d0, step, len }) {
  const terms = [start];
  const diffs = [];
  for (let i = 0; i < len - 1; i++) {
    const d = d0 + i * step;
    diffs.push(d);
    terms.push(terms[terms.length - 1] + d);
  }
  const nextDiff = d0 + (len - 1) * step;
  const last = terms[terms.length - 1];
  const answerValue = last + nextDiff;
  const diffList = diffs.map(formatSigned).join(', ');

  return {
    patternName: 'aritmetika_bertingkat',
    terms,
    answerValue,
    distractors: [
      last + diffs[diffs.length - 1],
      answerValue + step,
      answerValue - Math.sign(step) * Math.max(1, Math.abs(step) - 1),
      answerValue + Math.sign(step) * 2
    ],
    explanation: `Pola selisih bertingkat dengan beda antar-suku (${diffList}), di mana setiap selisih berubah sebesar ${formatSigned(step)}. Selisih berikutnya adalah ${formatSigned(diffs[diffs.length - 1])} ${formatSigned(step)} = ${formatSigned(nextDiff)}, sehingga ${last} ${formatSigned(nextDiff)} = ${answerValue}.`
  };
}

function makeGeometric({ start, ratio, op, len }) {
  const terms = [start];
  for (let i = 1; i < len; i++) {
    const prev = terms[i - 1];
    terms.push(op === 'mul' ? prev * ratio : prev / ratio);
  }
  const last = terms[terms.length - 1];
  const answerValue = op === 'mul' ? last * ratio : last / ratio;

  if (op === 'mul') {
    const stepText = terms
      .slice(0, -1)
      .map((t, i) => `${t} × ${ratio} = ${terms[i + 1]}`)
      .join(', ');
    return {
      patternName: 'geometri_perkalian',
      terms,
      answerValue,
      distractors: [
        last * (ratio + 1),
        answerValue - last,
        answerValue + ratio * 2,
        answerValue - ratio
      ],
      explanation: `Pola geometri dengan rasio perkalian ×${ratio}: ${stepText}. Maka suku berikutnya adalah ${last} × ${ratio} = ${answerValue}.`
    };
  }

  const stepText = terms
    .slice(0, -1)
    .map((t, i) => `${t} ÷ ${ratio} = ${terms[i + 1]}`)
    .join(', ');
  return {
    patternName: 'geometri_pembagian',
    terms,
    answerValue,
    distractors: [
      answerValue * 2,
      Math.max(1, Math.floor(answerValue / 2)),
      answerValue + ratio,
      answerValue + 2
    ],
    explanation: `Pola geometri menurun dengan pembagian ÷${ratio}: ${stepText}. Maka suku berikutnya adalah ${last} ÷ ${ratio} = ${answerValue}.`
  };
}

function makeFibonacci({ a, b, k, len }) {
  const terms = [a, b];
  for (let i = 2; i < len; i++) {
    terms.push(terms[i - 2] + terms[i - 1] + k);
  }
  const prev2 = terms[terms.length - 2];
  const prev1 = terms[terms.length - 1];
  const answerValue = prev2 + prev1 + k;

  const kSuffix = k === 0 ? '' : ` ${formatSigned(k)}`;
  const ruleLabel = k === 0
    ? 'Pola Fibonacci (setiap suku adalah jumlah dua suku sebelumnya)'
    : `Pola variasi Fibonacci (jumlah dua suku sebelumnya lalu ${formatSigned(k)})`;
  const sampleCheck = `${terms[0]} + ${terms[1]}${kSuffix} = ${terms[2]}, ${terms[1]} + ${terms[2]}${kSuffix} = ${terms[3]}`;

  return {
    patternName: k === 0 ? 'fibonacci' : 'fibonacci_modifikasi',
    terms,
    answerValue,
    distractors: [
      prev2 + prev1 + (k === 0 ? 2 : 0),
      prev1 + (prev1 - prev2),
      answerValue - 2,
      answerValue + 3
    ],
    explanation: `${ruleLabel}: ${sampleCheck}. Maka suku berikutnya adalah ${prev2} + ${prev1}${kSuffix} = ${answerValue}.`
  };
}

function makeAlternatingDual({ oddStart, oddStep, evenStart, evenStep, len, oddOp, evenOp }) {
  const oddTrack = [oddStart];
  const evenTrack = [evenStart];

  const stepVal = (prev, step, op) => {
    if (op === 'mul') return prev * step;
    if (op === 'div') return prev / step;
    return prev + step;
  };

  const opText = (step, op) => {
    if (op === 'mul') return `×${step}`;
    if (op === 'div') return `÷${step}`;
    return formatSigned(step);
  };

  for (let k = 1; k < 5; k++) {
    oddTrack.push(stepVal(oddTrack[k - 1], oddStep, oddOp));
    evenTrack.push(stepVal(evenTrack[k - 1], evenStep, evenOp));
  }

  const terms = [];
  for (let i = 0; i < len; i++) {
    if (i % 2 === 0) terms.push(oddTrack[Math.floor(i / 2)]);
    else terms.push(evenTrack[Math.floor(i / 2)]);
  }

  const targetIsOdd = len % 2 === 0;
  const targetTrackIdx = Math.floor(len / 2);
  const answerValue = targetIsOdd ? oddTrack[targetTrackIdx] : evenTrack[targetTrackIdx];
  const wrongTrackNext = targetIsOdd ? evenTrack[Math.floor((len - 1) / 2) + 1] : oddTrack[Math.floor((len - 1) / 2) + 1];

  const oddShown = terms.filter((_, i) => i % 2 === 0);
  const evenShown = terms.filter((_, i) => i % 2 === 1);
  const prevSameTrack = targetIsOdd ? oddShown[oddShown.length - 1] : evenShown[evenShown.length - 1];
  const activeOpStr = targetIsOdd ? opText(oddStep, oddOp) : opText(evenStep, evenOp);
  const trackLabel = targetIsOdd ? 'posisi ganjil' : 'posisi genap';

  return {
    patternName: 'larik_ganda',
    terms,
    answerValue,
    distractors: [
      wrongTrackNext,
      answerValue + (targetIsOdd ? 2 : -2),
      answerValue + (targetIsOdd ? -3 : 3),
      prevSameTrack + 1
    ],
    explanation: `Pola selang-seling (2 larik): Larik posisi ganjil (${oddShown.join(', ')}) mengikuti pola ${opText(oddStep, oddOp)}, sedangkan larik posisi genap (${evenShown.join(', ')}) mengikuti pola ${opText(evenStep, evenOp)}. Suku ke-${len + 1} berada di ${trackLabel}, sehingga ${prevSameTrack} (${activeOpStr}) = ${answerValue}.`
  };
}

function makePrimeSequence({ offset, step = 1 }) {
  const terms = Array.from({ length: 5 }, (_, i) => PRIMES_CACHE[offset + i * step]);
  const answerValue = PRIMES_CACHE[offset + 5 * step];
  if (step === 1) {
    return {
      patternName: 'bilangan_prima',
      terms,
      answerValue,
      distractors: [answerValue - 2, answerValue + 2, answerValue + 4, PRIMES_CACHE[offset + 6]],
      explanation: `Deret bilangan prima berurutan (${terms.join(', ')}). Bilangan prima tepat setelah ${terms[terms.length - 1]} adalah ${answerValue} (hanya habis dibagi 1 dan dirinya sendiri).`
    };
  }
  return {
    patternName: 'prima_loncat',
    terms,
    answerValue,
    distractors: [PRIMES_CACHE[offset + 9], PRIMES_CACHE[offset + 11], answerValue + 2, answerValue - 2],
    explanation: `Deret bilangan prima dengan melompati 1 bilangan prima setiap langkahnya (${terms.join(', ')}). Setelah ${terms[terms.length - 1]}, lewati ${PRIMES_CACHE[offset + 9]} sehingga suku berikutnya adalah ${answerValue}.`
  };
}

function makePrimeDiff({ start, primeStartIdx = 0 }) {
  const primeDiffs = PRIMES_CACHE.slice(primeStartIdx, primeStartIdx + 5);
  const terms = [start];
  for (let i = 0; i < 4; i++) {
    terms.push(terms[i] + primeDiffs[i]);
  }
  const last = terms[terms.length - 1];
  const nextPrime = primeDiffs[4];
  const answerValue = last + nextPrime;
  const shownDiffs = primeDiffs.slice(0, 4).map((p) => `+${p}`).join(', ');

  return {
    patternName: 'selisih_prima',
    terms,
    answerValue,
    distractors: [last + (nextPrime - 2), answerValue + 2, answerValue - 1, last + (nextPrime + 2)],
    explanation: `Pola selisih berupa deret bilangan prima (${shownDiffs}). Bilangan prima setelah ${primeDiffs[3]} adalah ${nextPrime}, sehingga suku berikutnya adalah ${last} + ${nextPrime} = ${answerValue}.`
  };
}

function makePowerSeries({ startN, offset, power = 2, len = 5 }) {
  const pow = (n) => (power === 3 ? n * n * n : n * n);
  const terms = Array.from({ length: len }, (_, i) => pow(startN + i) + offset);
  const nextN = startN + len;
  const answerValue = pow(nextN) + offset;
  const sym = power === 3 ? '³' : '²';
  const label = power === 3 ? 'kubik' : 'kuadrat';
  const formula = offset === 0 ? `n${sym}` : `n${sym} ${formatSigned(offset)}`;
  const offsetStr = offset === 0 ? '' : ` ${formatSigned(offset)}`;

  return {
    patternName: power === 3 ? 'kubik' : 'kuadrat',
    terms,
    answerValue,
    distractors: [
      answerValue - (power === 3 ? 10 : 2),
      answerValue + (power === 3 ? 10 : 2),
      pow(nextN) + (offset === 0 ? 1 : 0),
      answerValue + (power === 3 ? -1 : 4)
    ],
    explanation: `Pola bilangan ${label} ${formula} untuk n = ${startN}, ${startN + 1}, ..., ${nextN - 1}. Suku berikutnya untuk n = ${nextN} adalah ${nextN}${sym}${offsetStr} = ${pow(nextN)}${offsetStr} = ${answerValue}.`
  };
}

function makeAlternatingOps({ start, ops, len }) {
  const applyOp = (val, op) => {
    if (op.type === 'mul') return val * op.v;
    if (op.type === 'add') return val + op.v;
    if (op.type === 'sub') return val - op.v;
    return val;
  };
  const labelOp = (op) => {
    if (op.type === 'mul') return `×${op.v}`;
    if (op.type === 'add') return `+${op.v}`;
    if (op.type === 'sub') return `-${op.v}`;
    return '';
  };

  const terms = [start];
  const trace = [];
  for (let i = 0; i < len - 1; i++) {
    const op = ops[i % 2];
    const prev = terms[i];
    const next = applyOp(prev, op);
    terms.push(next);
    trace.push(`${prev} ${labelOp(op)} = ${next}`);
  }
  const nextOp = ops[(len - 1) % 2];
  const otherOp = ops[len % 2];
  const last = terms[terms.length - 1];
  const answerValue = applyOp(last, nextOp);

  return {
    patternName: 'operasi_bergantian',
    terms,
    answerValue,
    distractors: [applyOp(last, otherOp), answerValue + 2, answerValue - 2, answerValue + 4],
    explanation: `Pola operasi bergantian (${labelOp(ops[0])}, ${labelOp(ops[1])}): ${trace.join(', ')}. Giliran operasi berikutnya adalah ${labelOp(nextOp)}, sehingga ${last} ${labelOp(nextOp)} = ${answerValue}.`
  };
}

// =========================================================================
// 1. STATIC DETERMINISTIC GENERATOR (60 SOAL TERKURASI)
// =========================================================================

export function generateStaticMathSeriesQuestions(seed = 20261214) {
  const rng = createRng(seed);

  const rawItems = [
    // Aritmetika Tetap (8)
    makeArithmetic({ start: 7, diff: 6, len: 5 }),
    makeArithmetic({ start: 14, diff: 9, len: 5 }),
    makeArithmetic({ start: 23, diff: 13, len: 5 }),
    makeArithmetic({ start: 5, diff: 17, len: 5 }),
    makeArithmetic({ start: 94, diff: -7, len: 5 }),
    makeArithmetic({ start: 125, diff: -11, len: 5 }),
    makeArithmetic({ start: 82, diff: -14, len: 5 }),
    makeArithmetic({ start: 31, diff: 19, len: 5 }),

    // Aritmetika Bertingkat (8)
    makeSecondOrder({ start: 5, d0: 3, step: 2, len: 5 }),
    makeSecondOrder({ start: 4, d0: 2, step: 2, len: 5 }),
    makeSecondOrder({ start: 1, d0: 4, step: 3, len: 5 }),
    makeSecondOrder({ start: 10, d0: 5, step: 4, len: 5 }),
    makeSecondOrder({ start: 3, d0: 1, step: 3, len: 5 }),
    makeSecondOrder({ start: 80, d0: -3, step: -3, len: 5 }),
    makeSecondOrder({ start: 100, d0: -2, step: -4, len: 5 }),
    makeSecondOrder({ start: 6, d0: 6, step: 5, len: 5 }),

    // Geometri (7)
    makeGeometric({ start: 3, ratio: 2, op: 'mul', len: 5 }),
    makeGeometric({ start: 5, ratio: 2, op: 'mul', len: 5 }),
    makeGeometric({ start: 2, ratio: 3, op: 'mul', len: 5 }),
    makeGeometric({ start: 4, ratio: 3, op: 'mul', len: 4 }),
    makeGeometric({ start: 3, ratio: 4, op: 'mul', len: 4 }),
    makeGeometric({ start: 384, ratio: 2, op: 'div', len: 5 }),
    makeGeometric({ start: 486, ratio: 3, op: 'div', len: 4 }),

    // Variasi Fibonacci (8)
    makeFibonacci({ a: 1, b: 1, k: 0, len: 6 }),
    makeFibonacci({ a: 2, b: 3, k: 0, len: 6 }),
    makeFibonacci({ a: 3, b: 4, k: 0, len: 6 }),
    makeFibonacci({ a: 4, b: 7, k: 0, len: 5 }),
    makeFibonacci({ a: 5, b: 6, k: 0, len: 5 }),
    makeFibonacci({ a: 2, b: 4, k: 1, len: 5 }),
    makeFibonacci({ a: 3, b: 5, k: 2, len: 5 }),
    makeFibonacci({ a: 4, b: 5, k: -1, len: 5 }),

    // Larik Ganda / Selang-Seling (8)
    makeAlternatingDual({ oddStart: 4, oddStep: 3, evenStart: 20, evenStep: -2, len: 6, oddOp: 'add', evenOp: 'add' }),
    makeAlternatingDual({ oddStart: 10, oddStep: 5, evenStart: 30, evenStep: -4, len: 6, oddOp: 'add', evenOp: 'add' }),
    makeAlternatingDual({ oddStart: 3, oddStep: 2, evenStart: 50, evenStep: -5, len: 6, oddOp: 'mul', evenOp: 'add' }),
    makeAlternatingDual({ oddStart: 7, oddStep: 6, evenStart: 100, evenStep: -10, len: 6, oddOp: 'add', evenOp: 'add' }),
    makeAlternatingDual({ oddStart: 5, oddStep: 4, evenStart: 40, evenStep: -3, len: 7, oddOp: 'add', evenOp: 'add' }),
    makeAlternatingDual({ oddStart: 12, oddStep: 7, evenStart: 2, evenStep: 2, len: 7, oddOp: 'add', evenOp: 'mul' }),
    makeAlternatingDual({ oddStart: 9, oddStep: -2, evenStart: 15, evenStep: 6, len: 7, oddOp: 'add', evenOp: 'add' }),
    makeAlternatingDual({ oddStart: 2, oddStep: 3, evenStart: 64, evenStep: 2, len: 7, oddOp: 'mul', evenOp: 'div' }),

    // Prima & Selisih Prima (7)
    makePrimeSequence({ offset: 0, step: 1 }),
    makePrimeSequence({ offset: 3, step: 1 }),
    makePrimeSequence({ offset: 6, step: 1 }),
    makePrimeSequence({ offset: 0, step: 2 }),
    makePrimeSequence({ offset: 1, step: 2 }),
    makePrimeDiff({ start: 4, primeStartIdx: 0 }),
    makePrimeDiff({ start: 10, primeStartIdx: 0 }),

    // Kuadrat & Kubik (7)
    makePowerSeries({ startN: 2, offset: 0, power: 2, len: 5 }),
    makePowerSeries({ startN: 1, offset: 1, power: 2, len: 5 }),
    makePowerSeries({ startN: 2, offset: -1, power: 2, len: 5 }),
    makePowerSeries({ startN: 3, offset: 2, power: 2, len: 5 }),
    makePowerSeries({ startN: 4, offset: -3, power: 2, len: 5 }),
    makePowerSeries({ startN: 1, offset: 0, power: 3, len: 5 }),
    makePowerSeries({ startN: 1, offset: 1, power: 3, len: 5 }),

    // Operasi Bergantian (7)
    makeAlternatingOps({ start: 2, ops: [{ type: 'mul', v: 2 }, { type: 'add', v: 3 }], len: 6 }),
    makeAlternatingOps({ start: 3, ops: [{ type: 'mul', v: 2 }, { type: 'sub', v: 1 }], len: 6 }),
    makeAlternatingOps({ start: 4, ops: [{ type: 'add', v: 3 }, { type: 'mul', v: 2 }], len: 6 }),
    makeAlternatingOps({ start: 5, ops: [{ type: 'mul', v: 2 }, { type: 'add', v: 4 }], len: 6 }),
    makeAlternatingOps({ start: 6, ops: [{ type: 'sub', v: 2 }, { type: 'mul', v: 2 }], len: 6 }),
    makeAlternatingOps({ start: 2, ops: [{ type: 'mul', v: 3 }, { type: 'sub', v: 2 }], len: 5 }),
    makeAlternatingOps({ start: 10, ops: [{ type: 'add', v: 5 }, { type: 'sub', v: 3 }], len: 6 })
  ];

  return rawItems.map((item, idx) =>
    buildQuestionObject({
      id: `gen-deret-${String(idx + 1).padStart(3, '0')}`,
      terms: item.terms,
      answerValue: item.answerValue,
      distractors: item.distractors,
      explanation: item.explanation,
      patternName: item.patternName,
      source: 'deterministic',
      rng
    })
  );
}

// =========================================================================
// 2. DYNAMIC REAL-TIME GENERATOR (TAK TERBATAS, PARAMETER ACAK, 100% AKURAT)
// =========================================================================

function sampleRandomSeriesItem(familyIndex, rng) {
  switch (familyIndex % 8) {
    case 0: {
      // Aritmetika Tetap (naik atau turun)
      const ascending = rng() < 0.65;
      const diff = ascending ? randInt(rng, 4, 23) : -randInt(rng, 4, 18);
      const start = ascending ? randInt(rng, 3, 45) : randInt(rng, 85, 180);
      return makeArithmetic({ start, diff, len: 5 });
    }
    case 1: {
      // Aritmetika Bertingkat
      const ascending = rng() < 0.72;
      const step = ascending ? randInt(rng, 2, 6) : -randInt(rng, 2, 5);
      const d0 = ascending ? randInt(rng, 1, 9) : -randInt(rng, 2, 7);
      const start = ascending ? randInt(rng, 2, 30) : randInt(rng, 95, 175);
      return makeSecondOrder({ start, d0, step, len: 5 });
    }
    case 2: {
      // Geometri (perkalian / pembagian bilangan bulat bersih)
      if (rng() < 0.65) {
        const ratio = pick(rng, [2, 3, 4]);
        const start = ratio === 2 ? randInt(rng, 2, 11) : randInt(rng, 2, 7);
        const len = ratio === 2 ? 5 : 4;
        return makeGeometric({ start, ratio, op: 'mul', len });
      }
      const ratio = pick(rng, [2, 3]);
      const baseEnd = randInt(rng, 2, 7);
      const len = ratio === 2 ? 5 : 4;
      const start = baseEnd * Math.pow(ratio, len);
      return makeGeometric({ start, ratio, op: 'div', len });
    }
    case 3: {
      // Variasi Fibonacci
      const a = randInt(rng, 1, 9);
      const b = randInt(rng, a + 1, a + 8);
      const k = pick(rng, [0, 0, 1, 2, -1]);
      return makeFibonacci({ a, b, k, len: 5 });
    }
    case 4: {
      // Larik Ganda / Pola Selang-Seling
      const len = pick(rng, [6, 7]);
      const oddOp = rng() < 0.25 ? 'mul' : 'add';
      const evenOp = rng() < 0.25 && oddOp !== 'mul' ? 'mul' : 'add';
      const oddStart = oddOp === 'mul' ? randInt(rng, 2, 5) : randInt(rng, 4, 35);
      const oddStep = oddOp === 'mul' ? pick(rng, [2, 3]) : pick(rng, [3, 4, 5, 6, 7, -2, -3, -4]);
      const evenStart = evenOp === 'mul' ? randInt(rng, 2, 5) : randInt(rng, 25, 95);
      const evenStep = evenOp === 'mul' ? pick(rng, [2, 3]) : pick(rng, [-2, -3, -4, -5, 4, 5, 6]);
      return makeAlternatingDual({ oddStart, oddStep, evenStart, evenStep, len, oddOp, evenOp });
    }
    case 5: {
      // Prima & Selisih Prima
      const mode = rng();
      if (mode < 0.35) {
        return makePrimeSequence({ offset: randInt(rng, 0, 20), step: 1 });
      } else if (mode < 0.65) {
        return makePrimeSequence({ offset: randInt(rng, 0, 12), step: 2 });
      }
      return makePrimeDiff({ start: randInt(rng, 2, 40), primeStartIdx: randInt(rng, 0, 5) });
    }
    case 6: {
      // Kuadrat & Kubik
      if (rng() < 0.78) {
        return makePowerSeries({
          startN: randInt(rng, 2, 8),
          offset: pick(rng, [-5, -3, -2, -1, 0, 1, 2, 3, 4, 5]),
          power: 2,
          len: 5
        });
      }
      return makePowerSeries({
        startN: randInt(rng, 1, 4),
        offset: pick(rng, [-2, -1, 0, 1, 2, 3]),
        power: 3,
        len: 4
      });
    }
    default: {
      // Operasi Bergantian
      const templates = [
        () => ({ start: randInt(rng, 2, 8), ops: [{ type: 'mul', v: 2 }, { type: 'add', v: randInt(rng, 2, 7) }], len: 6 }),
        () => ({ start: randInt(rng, 3, 9), ops: [{ type: 'mul', v: 2 }, { type: 'sub', v: randInt(rng, 1, 4) }], len: 6 }),
        () => ({ start: randInt(rng, 2, 8), ops: [{ type: 'add', v: randInt(rng, 2, 6) }, { type: 'mul', v: 2 }], len: 6 }),
        () => ({ start: randInt(rng, 5, 14), ops: [{ type: 'sub', v: randInt(rng, 1, 3) }, { type: 'mul', v: 2 }], len: 6 }),
        () => ({ start: randInt(rng, 8, 25), ops: [{ type: 'add', v: randInt(rng, 5, 11) }, { type: 'sub', v: randInt(rng, 2, 4) }], len: 6 })
      ];
      return makeAlternatingOps(pick(rng, templates)());
    }
  }
}

/**
 * Menghasilkan soal deret angka acak baru secara real-time (browser & CLI).
 *
 * @param {number} count - Jumlah soal yang diinginkan
 * @param {number} [seed] - Seed PRNG (default: acak berdasarkan waktu)
 * @param {Set<string>} [excludePrompts] - Set prompt ternormalisasi yang harus dihindari
 * @param {object} [opts]
 * @param {string} [opts.idPrefix] - Prefix ID (default: 'live-deret')
 * @param {number} [opts.startIdNumber] - Nomor urut awal ID
 * @param {string} [opts.source] - Label source (default: 'dynamic')
 */
export function generateDynamicMathSeriesQuestions(
  count = 15,
  seed = (Date.now() ^ Math.floor(Math.random() * 0x7fffffff)),
  excludePrompts = new Set(),
  { idPrefix = 'live-deret', startIdNumber = 1, source = 'dynamic' } = {}
) {
  const rng = createRng(seed);
  const seen = new Set(excludePrompts);
  const questions = [];

  // Acak urutan keluarga pola agar distribusi merata
  const familyOrder = shuffleWithRng([0, 1, 2, 3, 4, 5, 6, 7], rng);
  let attempts = 0;
  const maxAttempts = Math.max(200, count * 25);

  while (questions.length < count && attempts < maxAttempts) {
    const famIdx = familyOrder[attempts % familyOrder.length];
    attempts++;

    const raw = sampleRandomSeriesItem(famIdx, rng);
    if (!raw || !Number.isInteger(raw.answerValue)) continue;
    if (raw.terms.some((n) => !Number.isInteger(n) || Math.abs(n) > 5000)) continue;
    if (Math.abs(raw.answerValue) > 5000) continue;

    const promptKey = `${raw.terms.join(', ')}, ...`.toLowerCase();
    if (seen.has(promptKey)) continue;
    seen.add(promptKey);

    const idNum = String(startIdNumber + questions.length).padStart(3, '0');
    questions.push(
      buildQuestionObject({
        id: `${idPrefix}-${idNum}`,
        terms: raw.terms,
        answerValue: raw.answerValue,
        distractors: raw.distractors,
        explanation: raw.explanation,
        patternName: raw.patternName,
        source,
        rng
      })
    );
  }

  return shuffleWithRng(questions, rng);
}
