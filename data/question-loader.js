/**
 * Data loader terpadu yang menggabungkan bank data original dengan
 * dataset hasil generator (data/generated-questions.json) untuk ketiga modul tes:
 * 1. Tes Kemampuan Verbal, Logika Deduktif, & Deret Angka (MergedQuestionBank)
 * 2. Tes Ketelitian Data — Nama/Instansi & Alamat (MergedRealDataPool)
 * 3. Psikotes Hafalan Kata / IST ME (MergedMemoryDataSets)
 */

import {
  OriginalQuestionBank,
  OriginalRealDataPool,
  OriginalMemoryDataSets
} from './original-questions.js';
import generatedData from './generated-questions.json';

export const QUESTION_CATEGORIES = [
  'analogi',
  'sinonim',
  'antonim',
  'korelasi',
  'logika',
  'deret'
];

function normalizePromptKey(question) {
  const base = question.prompt
    || (question.part1 && question.part2 ? `${question.part1} = ${question.part2}` : '')
    || (question.word ? `${question.type}: ${question.word}` : '')
    || question.promptHtml
    || '';
  return String(base).toLowerCase().replace(/\s+/g, ' ').trim();
}

function isValidQuestion(q) {
  if (!q || typeof q !== 'object') return false;
  if (!QUESTION_CATEGORIES.includes(q.type)) return false;
  if (!Array.isArray(q.options) || q.options.length !== 4) return false;
  if (typeof q.answer !== 'string' || !q.options.includes(q.answer)) return false;
  if (typeof q.answerIndex === 'number') {
    if (q.answerIndex < 0 || q.answerIndex >= q.options.length) return false;
    if (q.options[q.answerIndex] !== q.answer) return false;
  }
  if (!q.promptHtml || typeof q.promptHtml !== 'string') return false;
  if (!q.explanation || typeof q.explanation !== 'string' || !q.explanation.trim()) return false;
  return true;
}

function buildMergedQuestionBank() {
  const merged = {
    analogi: [],
    sinonim: [],
    antonim: [],
    korelasi: [],
    logika: [],
    deret: []
  };

  const seenIds = new Set();
  const seenPrompts = new Set();

  const addQuestion = (q) => {
    if (!isValidQuestion(q)) return;

    const idKey = q.id ? String(q.id).trim() : null;
    const promptKey = `${q.type}::${normalizePromptKey(q)}`;

    if (idKey && seenIds.has(idKey)) return;
    if (seenPrompts.has(promptKey)) return;

    if (idKey) seenIds.add(idKey);
    seenPrompts.add(promptKey);
    merged[q.type].push(q);
  };

  for (const cat of QUESTION_CATEGORIES) {
    (OriginalQuestionBank[cat] || []).forEach(addQuestion);
  }

  const generatedList = Array.isArray(generatedData)
    ? generatedData
    : Array.isArray(generatedData?.questions)
      ? generatedData.questions
      : [];

  generatedList.forEach(addQuestion);

  return merged;
}

function dedupeStrings(items) {
  const seen = new Set();
  const result = [];
  for (const raw of items) {
    const clean = String(raw || '').trim();
    if (!clean) continue;
    const key = clean.toLowerCase().replace(/\s+/g, ' ');
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(clean);
  }
  return result;
}

function buildMergedRealDataPool() {
  const genKetelitian = generatedData?.ketelitianData || {};
  const genNames = Array.isArray(genKetelitian.names) ? genKetelitian.names : [];
  const genAddresses = Array.isArray(genKetelitian.addresses) ? genKetelitian.addresses : [];

  return {
    names: dedupeStrings([...OriginalRealDataPool.names, ...genNames]),
    addresses: dedupeStrings([...OriginalRealDataPool.addresses, ...genAddresses]),
    lookalikePairs: [...OriginalRealDataPool.lookalikePairs]
  };
}

function isValidMemorySet(setObj) {
  if (!setObj || typeof setObj !== 'object') return false;
  if (!setObj.id || typeof setObj.id !== 'string') return false;
  if (!Array.isArray(setObj.categories) || setObj.categories.length !== 5) return false;
  return setObj.categories.every(
    (cat) =>
      cat &&
      typeof cat.name === 'string' &&
      cat.name.trim().length > 0 &&
      Array.isArray(cat.words) &&
      cat.words.length === 5
  );
}

function buildMergedMemoryDataSets() {
  const merged = {};
  for (const [key, setObj] of Object.entries(OriginalMemoryDataSets)) {
    merged[key] = setObj;
  }

  const genSets = Array.isArray(generatedData?.memorySets) ? generatedData.memorySets : [];
  for (const setObj of genSets) {
    if (!isValidMemorySet(setObj)) continue;
    if (merged[setObj.id]) continue;
    merged[setObj.id] = setObj;
  }

  return merged;
}

export const MergedQuestionBank = buildMergedQuestionBank();
export const MergedRealDataPool = buildMergedRealDataPool();
export const MergedMemoryDataSets = buildMergedMemoryDataSets();

export function getQuestionBankCounts() {
  const counts = {};
  let total = 0;
  for (const cat of QUESTION_CATEGORIES) {
    counts[cat] = MergedQuestionBank[cat].length;
    total += counts[cat];
  }
  counts.all = total;
  counts.ketelitianNames = MergedRealDataPool.names.length;
  counts.ketelitianAddresses = MergedRealDataPool.addresses.length;
  counts.memorySets = Object.keys(MergedMemoryDataSets).length;
  return counts;
}
