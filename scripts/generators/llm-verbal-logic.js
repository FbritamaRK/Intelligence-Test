/**
 * Generator soal Kemampuan Verbal, Analogi, dan Penalaran Deduktif (Logika)
 * menggunakan Google GenAI SDK (@google/genai) dengan Structured Outputs (JSON Schema).
 *
 * Target default: 50 soal berbahasa Indonesia standar TPA / BUMN / CPNS / Perbankan:
 * - 15 soal Analogi Kata
 * - 10 soal Sinonim (Persamaan Kata)
 * - 10 soal Antonim (Lawan Kata)
 * - 15 soal Penalaran Deduktif / Silogisme
 */

import { GoogleGenAI, Type } from '@google/genai';
import {
  buildAnalogiHtml,
  buildSinonimHtml,
  buildAntonimHtml,
  buildLogikaHtml
} from '../lib/prompt-html.js';

const DEFAULT_MODEL = 'gemini-4-hydrogen';

function shuffleOptionsPreservingAnswer(options, answerIndex) {
  if (!Array.isArray(options) || options.length !== 4) return null;
  if (!Number.isInteger(answerIndex) || answerIndex < 0 || answerIndex >= options.length) return null;

  const trimmed = options.map((o) => String(o).trim());
  const correctText = trimmed[answerIndex];
  if (!correctText) return null;

  // Pastikan 4 opsi unik (case-insensitive)
  const lowerSet = new Set(trimmed.map((s) => s.toLowerCase()));
  if (lowerSet.size !== 4) return null;

  const shuffled = [...trimmed];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  const newIndex = shuffled.indexOf(correctText);
  return {
    options: shuffled,
    answerIndex: newIndex,
    answer: correctText
  };
}

const ANALOGI_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    questions: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          part1: {
            type: Type.STRING,
            description: 'Pasangan kata pertama dengan tanda hubung, contoh: "Dokter - Stetoskop"'
          },
          part2Prefix: {
            type: Type.STRING,
            description: 'Kata pertama dari pasangan kedua tanpa tanda hubung, contoh: "Hakim"'
          },
          options: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: 'Tepat 4 pilihan jawaban singkat dan unik dalam bahasa Indonesia'
          },
          answerIndex: {
            type: Type.INTEGER,
            description: 'Indeks jawaban benar (0, 1, 2, atau 3) dalam array options'
          },
          explanation: {
            type: Type.STRING,
            description: 'Penjelasan logika hubungan analogi secara jelas dalam bahasa Indonesia'
          }
        },
        required: ['part1', 'part2Prefix', 'options', 'answerIndex', 'explanation']
      }
    }
  },
  required: ['questions']
};

const VOCAB_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    questions: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          word: {
            type: Type.STRING,
            description: 'Kata target berbahasa Indonesia baku (KBBI) dalam HURUF KAPITAL, contoh: "AKTUAL"'
          },
          options: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: 'Tepat 4 pilihan jawaban unik dalam bahasa Indonesia'
          },
          answerIndex: {
            type: Type.INTEGER,
            description: 'Indeks jawaban benar (0, 1, 2, atau 3) dalam array options'
          },
          explanation: {
            type: Type.STRING,
            description: 'Penjelasan makna kata sesuai KBBI dan alasan jawaban benar dalam bahasa Indonesia'
          }
        },
        required: ['word', 'options', 'answerIndex', 'explanation']
      }
    }
  },
  required: ['questions']
};

const LOGIKA_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    questions: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          premises: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: 'Daftar 2 hingga 3 premis logika/silogisme yang jelas dan tidak ambigu'
          },
          question: {
            type: Type.STRING,
            description: 'Pertanyaan penutup singkat, contoh: "Kesimpulan yang paling tepat adalah..."'
          },
          options: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: 'Tepat 4 pilihan kesimpulan unik dalam bahasa Indonesia'
          },
          answerIndex: {
            type: Type.INTEGER,
            description: 'Indeks jawaban benar (0, 1, 2, atau 3) dalam array options'
          },
          explanation: {
            type: Type.STRING,
            description: 'Pembahasan deduktif langkah demi langkah (silogisme / modus ponens / modus tollens / ekuivalensi) dalam bahasa Indonesia'
          }
        },
        required: ['premises', 'question', 'options', 'answerIndex', 'explanation']
      }
    }
  },
  required: ['questions']
};

async function callStructuredBatch(ai, model, prompt, responseSchema, batchName = '') {
  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema,
        temperature: 0.7
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error(`Respons Gemini kosong untuk batch "${batchName}".`);
    }

    const parsed = JSON.parse(text);
    if (!parsed || !Array.isArray(parsed.questions)) {
      throw new Error(`Format JSON dari Gemini untuk batch "${batchName}" tidak memiliki array "questions".`);
    }
    return parsed.questions;
  } catch (err) {
    const detail = err?.message || String(err);
    throw new Error(`Gemini API gagal pada batch "${batchName}" (model: ${model}): ${detail}`);
  }
}

/**
 * Menghasilkan 50 soal verbal, analogi, dan penalaran deduktif berbahasa Indonesia via Gemini API.
 *
 * @param {object} options
 * @param {string} options.apiKey - GEMINI_API_KEY
 * @param {string} [options.model] - Nama model Gemini (default: gemini-2.5-flash)
 * @param {string[]} [options.existingPrompts] - Daftar prompt/kata yang sudah ada agar dihindari
 */
export async function generateVerbalAndLogicQuestions({
  apiKey,
  model = process.env.GEMINI_MODEL || DEFAULT_MODEL,
  existingPrompts = []
}) {
  if (!apiKey) {
    throw new Error(
      'GEMINI_API_KEY tidak ditemukan. Buat file .env berdasarkan .env.example dan isi GEMINI_API_KEY Anda.'
    );
  }

  const ai = new GoogleGenAI({ apiKey });
  const exclusionSample = existingPrompts.slice(-200).join('; ');

  const batches = [
    {
      name: 'analogi',
      target: 15,
      requestCount: 17,
      schema: ANALOGI_SCHEMA,
      prompt: `Anda adalah penyusun soal Psikotes & Tes Potensi Akademik (TPA) standar seleksi BUMN, Perbankan, dan CPNS Indonesia.
Buatlah tepat 17 soal ANALOGI KATA berkualitas tinggi dalam Bahasa Indonesia yang beragam jenis hubungannya (sebab-akibat, alat-profesi, bagian-keseluruhan, bahan-produk, fungsi, antonim/sinonim pasangan, tempat-aktivitas, proses-hasil, sains).
Aturan ketat:
- Pastikan hanya ada 1 jawaban yang secara logis paling tepat dan tidak ambigu.
- Semua 4 pilihan jawaban harus unik, ringkas (1-3 kata), dan pengecohnya masuk akal.
- Hindari soal yang mirip atau sama dengan daftar soal yang sudah ada: [${exclusionSample}].
- Penjelasan wajib jelas dan menyebutkan jenis hubungan analoginya dalam Bahasa Indonesia baku.`
    },
    {
      name: 'sinonim',
      target: 10,
      requestCount: 12,
      schema: VOCAB_SCHEMA,
      prompt: `Anda adalah penyusun soal Psikotes & TPA standar seleksi BUMN, Perbankan, dan CPNS Indonesia.
Buatlah tepat 12 soal SINONIM (Persamaan Kata) menggunakan kosakata baku KBBI dan kata serapan akademis/formal Bahasa Indonesia (tingkat menengah-sulit yang sering muncul di TPA/SKD CPNS).
Aturan ketat:
- "word" ditulis dalam HURUF KAPITAL (1 kata baku KBBI).
- 4 pilihan jawaban harus unik, jelas, dan hanya 1 yang merupakan sinonim tepat sesuai KBBI.
- JANGAN mengulangi kata berikut: [${exclusionSample}].
- Penjelasan wajib menjelaskan definisi KBBI dari kata tersebut dalam Bahasa Indonesia.`
    },
    {
      name: 'antonim',
      target: 10,
      requestCount: 12,
      schema: VOCAB_SCHEMA,
      prompt: `Anda adalah penyusun soal Psikotes & TPA standar seleksi BUMN, Perbankan, dan CPNS Indonesia.
Buatlah tepat 12 soal ANTONIM (Lawan Kata) menggunakan kosakata baku KBBI dan kata serapan akademis/formal Bahasa Indonesia (tingkat menengah-sulit yang sering muncul di TPA/SKD CPNS).
Aturan ketat:
- "word" ditulis dalam HURUF KAPITAL (1 kata baku KBBI).
- 4 pilihan jawaban harus unik, jelas, dan hanya 1 yang merupakan lawan kata (antonim) paling tepat.
- JANGAN mengulangi kata berikut: [${exclusionSample}].
- Penjelasan wajib menjelaskan arti kata target dan mengapa jawaban terpilih merupakan lawan katanya.`
    },
    {
      name: 'logika',
      target: 15,
      requestCount: 17,
      schema: LOGIKA_SCHEMA,
      prompt: `Anda adalah penyusun soal Psikotes & TIU CPNS / TPA BUMN Indonesia.
Buatlah tepat 17 soal PENALARAN DEDUKTIF & SILOGISME dalam Bahasa Indonesia.
Variasikan pola penalaran: silogisme kategoris (Semua A adalah B; Sebagian C adalah A), modus ponens, modus tollens, negasi kuantor (Semua/Sebagian), silogisme disjungtif, dan perbandingan urutan/analitis singkat.
Aturan ketat:
- Setiap soal memiliki 2 hingga 3 premis yang ringkas, realistis (konteks kantor, pendidikan, seleksi, logistik, sehari-hari), dan 100% valid secara logika formal.
- Tepat 1 pilihan jawaban yang sahih secara deduktif; 3 pengecoh berupa kesesatan logika umum (converse error, inverse error, generalisasi berlebih).
- Penjelasan wajib menguraikan deduksi logisnya secara runtut langkah demi langkah dalam Bahasa Indonesia baku.`
    }
  ];

  const collected = [];

  for (const batch of batches) {
    console.log(`  🤖 Meminta Gemini (${model}) membuat ${batch.requestCount} soal kategori "${batch.name}" (target ${batch.target})...`);
    const rawItems = await callStructuredBatch(ai, model, batch.prompt, batch.schema, batch.name);

    let acceptedInBatch = 0;
    for (const item of rawItems) {
      if (acceptedInBatch >= batch.target) break;

      const optPack = shuffleOptionsPreservingAnswer(item.options, item.answerIndex);
      if (!optPack) continue;

      const explanation = String(item.explanation || '').trim();
      if (!explanation) continue;

      const seqNum = String(acceptedInBatch + 1).padStart(3, '0');

      if (batch.name === 'analogi') {
        const part1 = String(item.part1 || '').trim();
        const part2Prefix = String(item.part2Prefix || '').replace(/\s*-\s*\.+$/, '').trim();
        if (!part1 || !part2Prefix) continue;

        const part2 = `${part2Prefix} - ....`;
        collected.push({
          id: `gen-analogi-${seqNum}`,
          type: 'analogi',
          tag: 'Analogi Hubungan Kata',
          part1,
          part2,
          prompt: `${part1} = ${part2}`,
          promptHtml: buildAnalogiHtml(part1, part2Prefix),
          options: optPack.options,
          answerIndex: optPack.answerIndex,
          answer: optPack.answer,
          explanation,
          source: 'gemini'
        });
        acceptedInBatch++;
      } else if (batch.name === 'sinonim') {
        const word = String(item.word || '').trim().toUpperCase();
        if (!word) continue;

        collected.push({
          id: `gen-sinonim-${seqNum}`,
          type: 'sinonim',
          tag: 'Sinonim (Persamaan Kata)',
          word,
          prompt: `Sinonim: ${word}`,
          promptHtml: buildSinonimHtml(word),
          options: optPack.options,
          answerIndex: optPack.answerIndex,
          answer: optPack.answer,
          explanation,
          source: 'gemini'
        });
        acceptedInBatch++;
      } else if (batch.name === 'antonim') {
        const word = String(item.word || '').trim().toUpperCase();
        if (!word) continue;

        collected.push({
          id: `gen-antonim-${seqNum}`,
          type: 'antonim',
          tag: 'Antonim (Lawan Kata)',
          word,
          prompt: `Antonim: ${word}`,
          promptHtml: buildAntonimHtml(word),
          options: optPack.options,
          answerIndex: optPack.answerIndex,
          answer: optPack.answer,
          explanation,
          source: 'gemini'
        });
        acceptedInBatch++;
      } else if (batch.name === 'logika') {
        const premises = Array.isArray(item.premises)
          ? item.premises.map((p) => String(p).trim()).filter(Boolean)
          : [];
        const question = String(item.question || 'Kesimpulan yang paling tepat adalah...').trim();
        if (premises.length < 2) continue;

        collected.push({
          id: `gen-logika-${seqNum}`,
          type: 'logika',
          tag: 'Penalaran Deduktif & Silogisme',
          premises,
          prompt: `${premises.join(' ')} ${question}`,
          promptHtml: buildLogikaHtml(premises, question),
          options: optPack.options,
          answerIndex: optPack.answerIndex,
          answer: optPack.answer,
          explanation,
          source: 'gemini'
        });
        acceptedInBatch++;
      }
    }

    console.log(`  ✅ Kategori "${batch.name}": ${acceptedInBatch}/${batch.target} soal valid diterima.`);
  }

  return collected;
}
