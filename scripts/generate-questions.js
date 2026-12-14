#!/usr/bin/env node
/**
 * Automated Question Bank Generator (All 3 Modules)
 * 1. Deterministic & Dynamic Math/Number Series Generator (zero calculation errors)
 * 2. Gemini LLM Generator via @google/genai Structured Outputs:
 *    - Verbal, Analogi, & Penalaran Deduktif (Logika)
 *    - Bank Data Tes Ketelitian (Nama/Instansi & Alamat Indonesia)
 *    - Paket Psikotes Hafalan Kata (IST ME: 5 kategori × 5 kata)
 * 3. Validation & Deduplication against existing original + generated datasets
 * 4. Saves clean JSON output to data/generated-questions.json
 *
 * Usage:
 *   npm run generate:questions                       (replace: all 3 modules)
 *   npm run generate:questions:append                (append: grows all 3 modules without duplicates)
 *   npm run generate:questions -- --math-only        (deterministic math only, preserves Gemini data)
 *   npm run generate:questions -- --llm-only         (Gemini verbal/logic + ketelitian + memory)
 *   npm run generate:questions -- --extras-only      (Gemini ketelitian + memory only, preserves questions)
 *   npm run generate:questions -- --model=gemini-4-hydrogen
 */

import 'dotenv/config';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  OriginalQuestionBank,
  OriginalRealDataPool,
  OriginalMemoryDataSets,
  flattenQuestionBank
} from '../data/original-questions.js';
import {
  generateMathSeriesQuestions,
  generateDynamicMathSeriesQuestions
} from './generators/math-series.js';
import { generateVerbalAndLogicQuestions } from './generators/llm-verbal-logic.js';
import {
  generateKetelitianPool,
  generateMemorySets
} from './generators/llm-ketelitian-memory.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const OUTPUT_PATH = path.join(ROOT_DIR, 'data', 'generated-questions.json');

const DEFAULT_MODEL = 'gemini-4-hydrogen';
const ALLOWED_TYPES = new Set(['analogi', 'sinonim', 'antonim', 'korelasi', 'logika', 'deret']);

function parseArgs(argv) {
  const args = {
    append: false,
    mathOnly: false,
    llmOnly: false,
    extrasOnly: false,
    mathCount: null,
    model: process.env.GEMINI_MODEL || DEFAULT_MODEL,
    seed: null
  };

  for (const arg of argv) {
    if (arg === '--append') args.append = true;
    else if (arg === '--math-only') args.mathOnly = true;
    else if (arg === '--llm-only') args.llmOnly = true;
    else if (arg === '--extras-only') args.extrasOnly = true;
    else if (arg.startsWith('--model=')) args.model = arg.slice('--model='.length).trim();
    else if (arg.startsWith('--math-count=')) {
      const parsed = Number.parseInt(arg.slice('--math-count='.length), 10);
      if (!Number.isNaN(parsed) && parsed > 0) args.mathCount = parsed;
    } else if (arg.startsWith('--seed=')) {
      const parsed = Number.parseInt(arg.slice('--seed='.length), 10);
      if (!Number.isNaN(parsed)) args.seed = parsed;
    }
  }

  return args;
}

function normalizeText(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

function getPromptDedupeKey(question) {
  if (question.type === 'sinonim' || question.type === 'antonim') {
    const targetWord = question.word || question.prompt;
    return `${question.type}::${normalizeText(targetWord)}`;
  }
  return `${question.type}::${normalizeText(question.prompt)}`;
}

function getNextIdCounters(existingQuestions) {
  const maxByType = {};
  for (const q of existingQuestions) {
    const match = String(q.id || '').match(/^gen-([a-z]+)-(\d+)$/);
    if (match) {
      const [, type, numStr] = match;
      const num = Number.parseInt(numStr, 10);
      if (!Number.isNaN(num)) {
        maxByType[type] = Math.max(maxByType[type] || 0, num);
      }
    }
  }
  return maxByType;
}

function assignNonCollidingIds(candidates, existingQuestions) {
  const counters = getNextIdCounters(existingQuestions);
  return candidates.map((q) => {
    if (!q || typeof q !== 'object' || !q.type) return q;
    counters[q.type] = (counters[q.type] || 0) + 1;
    return {
      ...q,
      id: `gen-${q.type}-${String(counters[q.type]).padStart(3, '0')}`
    };
  });
}

/**
 * Memvalidasi struktur setiap soal dan membuang duplikasi ID/prompt
 * baik terhadap bank soal baseline (original + existing) maupun antar soal baru.
 */
export function validateAndDeduplicate(candidates, baselineQuestions) {
  const seenIds = new Set();
  const seenPromptKeys = new Set();

  for (const base of baselineQuestions) {
    if (base.id) seenIds.add(String(base.id).trim());
    seenPromptKeys.add(getPromptDedupeKey(base));
  }

  const valid = [];
  const rejected = [];

  for (const q of candidates) {
    const errors = [];

    if (!q || typeof q !== 'object') {
      rejected.push({ id: '(null)', reasons: ['Item bukan objek yang valid'] });
      continue;
    }

    const id = String(q.id || '').trim();
    if (!id) errors.push('ID kosong');
    else if (seenIds.has(id)) errors.push(`ID duplikat: ${id}`);

    if (!ALLOWED_TYPES.has(q.type)) {
      errors.push(`Tipe soal tidak valid: ${q.type}`);
    }

    if (typeof q.tag !== 'string' || !q.tag.trim()) {
      errors.push('Field "tag" kosong');
    }

    if (typeof q.prompt !== 'string' || !q.prompt.trim()) {
      errors.push('Field "prompt" kosong');
    }

    if (typeof q.promptHtml !== 'string' || !q.promptHtml.trim()) {
      errors.push('Field "promptHtml" kosong');
    }

    if (!Array.isArray(q.options) || q.options.length !== 4) {
      errors.push(`Jumlah opsi harus tepat 4 (ditemukan ${Array.isArray(q.options) ? q.options.length : 'non-array'})`);
    } else {
      const normalizedOpts = q.options.map((opt) => normalizeText(opt));
      if (normalizedOpts.some((opt) => !opt)) {
        errors.push('Terdapat opsi jawaban kosong');
      }
      if (new Set(normalizedOpts).size !== q.options.length) {
        errors.push('Terdapat opsi jawaban duplikat');
      }
    }

    if (!Number.isInteger(q.answerIndex) || !Array.isArray(q.options) || q.answerIndex < 0 || q.answerIndex >= q.options.length) {
      errors.push(`answerIndex tidak valid: ${q.answerIndex}`);
    } else if (q.options[q.answerIndex] !== q.answer) {
      errors.push(`Mismatch antara options[answerIndex] ("${q.options[q.answerIndex]}") dan answer ("${q.answer}")`);
    }

    if (typeof q.explanation !== 'string' || q.explanation.trim().length < 10) {
      errors.push('Penjelasan (explanation) kosong atau terlalu singkat');
    }

    const promptKey = getPromptDedupeKey(q);
    if (seenPromptKeys.has(promptKey)) {
      errors.push(`Prompt duplikat: "${q.prompt}"`);
    }

    if (errors.length > 0) {
      rejected.push({ id: id || '(tanpa-id)', prompt: q.prompt, reasons: errors });
      continue;
    }

    seenIds.add(id);
    seenPromptKeys.add(promptKey);
    valid.push(q);
  }

  return { valid, rejected };
}

function validateAndDeduplicateStrings(candidates, baselineStrings) {
  const seen = new Set(baselineStrings.map((s) => normalizeText(s)));
  const valid = [];

  for (const item of candidates) {
    const clean = String(item || '').trim();
    if (clean.length < 6 || clean.length > 55) continue;
    const key = normalizeText(clean);
    if (seen.has(key)) continue;
    seen.add(key);
    valid.push(clean);
  }

  return valid;
}

function getNextMemorySetNumber(existingSets) {
  let maxNum = 2; // Original sets are set1 & set2
  for (const s of existingSets) {
    const match = String(s?.id || '').match(/^set(\d+)$/);
    if (match) {
      const n = Number.parseInt(match[1], 10);
      if (!Number.isNaN(n)) maxNum = Math.max(maxNum, n);
    }
  }
  return maxNum + 1;
}

function validateAndDeduplicateMemorySets(candidateSets, baselineSets) {
  const existingCategoryFingerprints = new Set(
    baselineSets.map((s) =>
      (s.categories || [])
        .map((c) => normalizeText(c.name))
        .sort()
        .join('|')
    )
  );

  let nextNum = getNextMemorySetNumber(baselineSets);
  const valid = [];

  for (const s of candidateSets) {
    if (!Array.isArray(s?.categories) || s.categories.length !== 5) continue;

    const catNames = s.categories.map((c) => normalizeText(c.name));
    if (new Set(catNames).size !== 5) continue;

    const fingerprint = [...catNames].sort().join('|');
    if (existingCategoryFingerprints.has(fingerprint)) continue;

    const allWords = [];
    let ok = true;
    for (const c of s.categories) {
      if (!Array.isArray(c.words) || c.words.length !== 5) {
        ok = false;
        break;
      }
      for (const w of c.words) {
        const norm = normalizeText(w);
        if (!norm) {
          ok = false;
          break;
        }
        allWords.push(norm);
      }
    }
    if (!ok) continue;

    // Pastikan semua 25 kata unik dalam satu paket
    if (new Set(allWords).size !== 25) continue;

    // Pastikan minimal 18 huruf awalan unik agar otentik standar IST ME
    const uniqueInitials = new Set(allWords.map((w) => w.charAt(0).toUpperCase()));
    if (uniqueInitials.size < 18) continue;

    const id = `set${nextNum}`;
    const catListLabel = s.catTitleList
      || s.categories.map((c) => c.name.charAt(0) + c.name.slice(1).toLowerCase()).join(', ');
    const title = `Set ${nextNum}: ${s.themeLabel || 'IST Ekspansi'} (${catListLabel})`;

    valid.push({
      id,
      title,
      categories: s.categories,
      source: 'gemini'
    });

    existingCategoryFingerprints.add(fingerprint);
    nextNum++;
  }

  return valid;
}

async function readExistingPayload() {
  try {
    const raw = await fs.readFile(OUTPUT_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    return {
      questions: Array.isArray(parsed?.questions) ? parsed.questions : [],
      ketelitianData: {
        names: Array.isArray(parsed?.ketelitianData?.names) ? parsed.ketelitianData.names : [],
        addresses: Array.isArray(parsed?.ketelitianData?.addresses) ? parsed.ketelitianData.addresses : []
      },
      memorySets: Array.isArray(parsed?.memorySets) ? parsed.memorySets : []
    };
  } catch {
    return {
      questions: [],
      ketelitianData: { names: [], addresses: [] },
      memorySets: []
    };
  }
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const originalQuestions = flattenQuestionBank(OriginalQuestionBank);
  const originalMemoryList = Object.values(OriginalMemoryDataSets);
  const existing = await readExistingPayload();

  console.log('============================================================');
  console.log('🧠 Automated Psychotest Question Bank Generator (3 Modul)');
  console.log(`⚙️  Mode: ${args.extrasOnly ? 'EXTRAS-ONLY (Ketelitian & Hafalan Kata)' : args.append ? 'APPEND (menambahkan ke bank soal existing)' : 'REPLACE (membuat ulang batch penuh)'}`);
  console.log('============================================================');
  console.log(`📚 Original : ${originalQuestions.length} soal TPA | ${OriginalRealDataPool.names.length} nama & ${OriginalRealDataPool.addresses.length} alamat | ${originalMemoryList.length} paket IST`);
  if (args.append || args.extrasOnly) {
    console.log(`📦 Existing : ${existing.questions.length} soal TPA | ${existing.ketelitianData.names.length} nama & ${existing.ketelitianData.addresses.length} alamat | ${existing.memorySets.length} paket IST`);
  }

  let newMathQuestions = [];
  let newLlmQuestions = [];
  let preservedQuestions = [];

  if (args.append || args.extrasOnly) {
    preservedQuestions = [...existing.questions];
  } else {
    if (args.llmOnly) {
      preservedQuestions = existing.questions.filter((q) => q.source === 'deterministic' || q.source === 'dynamic' || q.type === 'deret');
    } else if (args.mathOnly) {
      preservedQuestions = existing.questions.filter((q) => q.source === 'gemini');
    }
  }

  const preserveExtras = args.append || args.mathOnly;
  const preservedKetelitian = {
    names: preserveExtras ? [...existing.ketelitianData.names] : [],
    addresses: preserveExtras ? [...existing.ketelitianData.addresses] : []
  };
  const preservedMemorySets = preserveExtras ? [...existing.memorySets] : [];

  const existingDeretPrompts = new Set(
    [...originalQuestions, ...preservedQuestions]
      .filter((q) => q.type === 'deret')
      .map((q) => normalizeText(q.prompt))
  );

  // 1. Math / Number Series Generation
  if (!args.llmOnly && !args.extrasOnly) {
    if (args.append && preservedQuestions.some((q) => q.type === 'deret')) {
      const targetMathCount = args.mathCount || 20;
      const dynamicSeed = args.seed ?? (Date.now() ^ Math.floor(Math.random() * 0x7fffffff));
      console.log(`\n[1/4] Menjalankan Dynamic Math/Number Series Generator (+${targetMathCount} soal baru)...`);
      newMathQuestions = generateDynamicMathSeriesQuestions(
        targetMathCount,
        dynamicSeed,
        existingDeretPrompts,
        { idPrefix: 'gen-deret', startIdNumber: 1, source: 'deterministic' }
      );
      console.log(`  ✅ Dihasilkan ${newMathQuestions.length} soal deret angka baru.`);
    } else {
      const staticSeed = args.seed ?? 20261214;
      console.log('\n[1/4] Menjalankan Deterministic Math/Number Series Generator...');
      newMathQuestions = generateMathSeriesQuestions(staticSeed);
      console.log(`  ✅ Dihasilkan ${newMathQuestions.length} soal deret angka & pola bilangan.`);
    }
  } else {
    console.log(`\n[1/4] Melewati generator deret angka (mempertahankan ${preservedQuestions.filter((q) => q.type === 'deret').length} soal).`);
  }

  // Cek GEMINI_API_KEY jika butuh panggilan LLM
  const needsGemini = !args.mathOnly;
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (needsGemini && (!apiKey || apiKey === 'your_gemini_api_key_here')) {
    throw new Error(
      'GEMINI_API_KEY belum dikonfigurasi di file .env! Salin .env.example menjadi .env dan isi GEMINI_API_KEY Anda (atau gunakan --math-only).'
    );
  }

  // 2. Gemini LLM Verbal & Deductive Logic
  if (!args.mathOnly && !args.extrasOnly) {
    console.log('\n[2/4] Menjalankan Gemini LLM Generator (Verbal, Analogi, & Logika Deduktif)...');
    const exclusionPool = [...originalQuestions, ...preservedQuestions]
      .filter((q) => q.type !== 'deret')
      .map((q) => q.word || q.prompt);

    newLlmQuestions = await generateVerbalAndLogicQuestions({
      apiKey,
      model: args.model,
      existingPrompts: exclusionPool
    });
    console.log(`  ✅ Total soal verbal & logika baru dari Gemini: ${newLlmQuestions.length} soal.`);
  } else {
    console.log(`\n[2/4] Melewati Gemini Verbal/Logika (mempertahankan ${preservedQuestions.filter((q) => q.source === 'gemini').length} soal).`);
  }

  // 3. Gemini LLM Ketelitian Data Pool + Hafalan Kata (IST ME) Sets
  let rawKetelitian = { names: [], addresses: [] };
  let rawMemorySets = [];

  if (!args.mathOnly) {
    console.log('\n[3/4] Menjalankan Gemini LLM Generator (Tes Ketelitian & Paket Hafalan Kata IST)...');
    const existingNames = [...OriginalRealDataPool.names, ...preservedKetelitian.names];
    const existingAddresses = [...OriginalRealDataPool.addresses, ...preservedKetelitian.addresses];
    const existingCategoryNames = [...originalMemoryList, ...preservedMemorySets]
      .flatMap((s) => (s.categories || []).map((c) => c.name));

    rawKetelitian = await generateKetelitianPool({
      apiKey,
      model: args.model,
      existingNames,
      existingAddresses,
      nameCount: 20,
      addressCount: 15
    });

    rawMemorySets = await generateMemorySets({
      apiKey,
      model: args.model,
      existingCategoryNames,
      setCount: 2
    });
  } else {
    console.log(`\n[3/4] Mode --math-only: mempertahankan ${preservedKetelitian.names.length} nama, ${preservedKetelitian.addresses.length} alamat, & ${preservedMemorySets.length} paket IST.`);
  }

  // 4. Validation & Deduplication (All 3 Modules)
  console.log('\n[4/4] Validasi & Deduplikasi...');
  const rawNewCandidates = [...newMathQuestions, ...newLlmQuestions];
  const newCandidatesWithUniqueIds = args.append
    ? assignNonCollidingIds(rawNewCandidates, preservedQuestions)
    : rawNewCandidates;

  const baselineQuestions = [...originalQuestions, ...preservedQuestions];
  const { valid: acceptedNewQuestions, rejected } = validateAndDeduplicate(
    newCandidatesWithUniqueIds,
    baselineQuestions
  );

  if (rejected.length > 0) {
    console.warn(`  ⚠️  ${rejected.length} soal TPA baru ditolak saat validasi/deduplikasi:`);
    rejected.slice(0, 10).forEach((item) => {
      console.warn(`     - [${item.id}] ${item.reasons.join('; ')}`);
    });
  }

  const acceptedNewNames = validateAndDeduplicateStrings(rawKetelitian.names, [
    ...OriginalRealDataPool.names,
    ...preservedKetelitian.names
  ]);
  const acceptedNewAddresses = validateAndDeduplicateStrings(rawKetelitian.addresses, [
    ...OriginalRealDataPool.addresses,
    ...preservedKetelitian.addresses
  ]);
  const acceptedNewMemorySets = validateAndDeduplicateMemorySets(rawMemorySets, [
    ...originalMemoryList,
    ...preservedMemorySets
  ]);

  const finalQuestions = [...preservedQuestions, ...acceptedNewQuestions];
  const finalKetelitian = {
    names: [...preservedKetelitian.names, ...acceptedNewNames],
    addresses: [...preservedKetelitian.addresses, ...acceptedNewAddresses]
  };
  const finalMemorySets = [...preservedMemorySets, ...acceptedNewMemorySets];

  const countsByType = {
    total: finalQuestions.length,
    deret: 0,
    analogi: 0,
    sinonim: 0,
    antonim: 0,
    logika: 0,
    korelasi: 0,
    ketelitianNames: finalKetelitian.names.length,
    ketelitianAddresses: finalKetelitian.addresses.length,
    memorySets: finalMemorySets.length
  };
  for (const q of finalQuestions) {
    countsByType[q.type] = (countsByType[q.type] || 0) + 1;
  }

  const payload = {
    version: '1.2.0',
    generatedAt: new Date().toISOString(),
    mode: args.extrasOnly ? 'extras-only' : args.append ? 'append' : 'replace',
    counts: countsByType,
    questions: finalQuestions,
    ketelitianData: finalKetelitian,
    memorySets: finalMemorySets
  };

  await fs.mkdir(path.dirname(OUTPUT_PATH), { recursive: true });
  await fs.writeFile(OUTPUT_PATH, JSON.stringify(payload, null, 2) + '\n', 'utf8');

  console.log('\n============================================================');
  console.log(`✅ Selesai! Disimpan ke: ${path.relative(ROOT_DIR, OUTPUT_PATH)}`);
  console.log('------------------------------------------------------------');
  console.log(`   📚 Verbal & Logika (+${acceptedNewQuestions.length} baru):`);
  console.log(`      • Deret Angka (deret)    : ${countsByType.deret}`);
  console.log(`      • Analogi Kata (analogi) : ${countsByType.analogi}`);
  console.log(`      • Sinonim (sinonim)      : ${countsByType.sinonim}`);
  console.log(`      • Antonim (antonim)      : ${countsByType.antonim}`);
  console.log(`      • Logika Deduktif        : ${countsByType.logika}`);
  console.log(`      • Total TPA (+43 orig)   : ${finalQuestions.length + originalQuestions.length} soal`);
  console.log(`   🎯 Tes Ketelitian (+${acceptedNewNames.length} nama, +${acceptedNewAddresses.length} alamat baru):`);
  console.log(`      • Total Nama/Instansi    : ${OriginalRealDataPool.names.length + finalKetelitian.names.length}`);
  console.log(`      • Total Alamat           : ${OriginalRealDataPool.addresses.length + finalKetelitian.addresses.length}`);
  console.log(`   🧠 Hafalan Kata IST ME (+${acceptedNewMemorySets.length} paket baru):`);
  console.log(`      • Total Paket Hafalan    : ${originalMemoryList.length + finalMemorySets.length} set`);
  console.log('============================================================');
}

const isDirectExecution = process.argv[1] && path.resolve(process.argv[1]) === __filename;

if (isDirectExecution) {
  (async () => {
    try {
      await main();
      process.exit(0);
    } catch (err) {
      console.error('\n❌ Gagal menjalankan generator:', err?.message || err);
      process.exit(1);
    }
  })();
}
