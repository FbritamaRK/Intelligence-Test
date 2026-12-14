/**
 * Generator Gemini Structured Outputs untuk:
 * 1. Bank Data Tes Ketelitian (Nama + gelar, Instansi Indonesia, & Alamat realistis)
 * 2. Paket Psikotes Hafalan Kata / IST Merkaufgaben (5 kategori × 5 kata dengan huruf awal unik A–Z)
 */

import { GoogleGenAI, Type } from '@google/genai';

const DEFAULT_MODEL = 'gemini-4-hydrogen';

const KETELITIAN_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    names: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'Daftar nama lengkap orang Indonesia (termasuk gelar akademik/profesi) dan nama instansi/perusahaan Indonesia yang realistis untuk tes ketelitian data'
    },
    addresses: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'Daftar alamat jalan, kompleks, gedung, atau RT/RW Indonesia yang realistis (20-38 karakter) untuk tes ketelitian data'
    }
  },
  required: ['names', 'addresses']
};

const MEMORY_SETS_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    sets: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          themeLabel: {
            type: Type.STRING,
            description: 'Label singkat paket, contoh: "IST Ekspansi"'
          },
          categories: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: {
                  type: Type.STRING,
                  description: 'Nama kategori dalam HURUF KAPITAL (1-2 kata), contoh: "SAYURAN", "NEGARA", "OLAHRAGA"'
                },
                icon: {
                  type: Type.STRING,
                  description: 'Tepat 1 emoji relevan untuk kategori tersebut'
                },
                words: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: 'Tepat 5 kata Bahasa Indonesia baku (Title Case, 1 kata) anggota kategori tersebut'
                }
              },
              required: ['name', 'icon', 'words']
            },
            description: 'Tepat 5 kategori yang berbeda'
          }
        },
        required: ['themeLabel', 'categories']
      }
    }
  },
  required: ['sets']
};

async function callGeminiJson(ai, model, prompt, responseSchema, label) {
  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema,
        temperature: 0.75
      }
    });

    const text = response.text;
    if (!text) throw new Error(`Respons Gemini kosong untuk "${label}".`);
    return JSON.parse(text);
  } catch (err) {
    const detail = err?.message || String(err);
    throw new Error(`Gemini API gagal pada "${label}" (model: ${model}): ${detail}`);
  }
}

function toTitleCase(word) {
  const clean = String(word || '').trim();
  if (!clean) return '';
  return clean
    .split(/\s+/)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join(' ');
}

/**
 * Menghasilkan pool Nama/Instansi dan Alamat baru untuk Tes Ketelitian Data.
 */
export async function generateKetelitianPool({
  apiKey,
  model = process.env.GEMINI_MODEL || DEFAULT_MODEL,
  existingNames = [],
  existingAddresses = [],
  nameCount = 20,
  addressCount = 15
}) {
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY tidak ditemukan untuk generateKetelitianPool.');
  }

  const ai = new GoogleGenAI({ apiKey });
  const excludeNames = existingNames.slice(-100).join('; ');
  const excludeAddresses = existingAddresses.slice(-100).join('; ');

  const prompt = `Anda adalah penyusun data Tes Ketelitian & Kecermatan Data (Clerical Test) standar seleksi BUMN, Perbankan, dan CPNS Indonesia.
Buatlah data realistis berbahasa Indonesia yang cocok untuk uji banding ketelitian karakter (panjang ideal 18–36 karakter, mengandung huruf besar-kecil, titik/koma, atau angka):
1. Tepat ${nameCount} entri "names": campuran nama lengkap orang Indonesia bergelar (mis. "Drs. H. Hendra Wijaya, M.Si.", "Nadia Kusuma Putri, S.E.") dan nama perusahaan/BUMN/instansi resmi (mis. "PT. Pertamina Hulu Energi", "Bank Rakyat Indonesia Tbk.").
2. Tepat ${addressCount} entri "addresses": alamat realistis Indonesia (mis. "Jl. Gatot Subroto Kav. 38-40", "Komp. Kelapa Gading Blok C-14", "Gedung Menara Mandiri Lt. 12").

Aturan ketat:
- Semua entri harus unik, wajar, tidak menyinggung, dan mudah dibaca.
- JANGAN mengulangi nama/instansi berikut: [${excludeNames}].
- JANGAN mengulangi alamat berikut: [${excludeAddresses}].`;

  console.log(`  🤖 Meminta Gemini (${model}) membuat ${nameCount} nama/instansi & ${addressCount} alamat untuk Tes Ketelitian...`);
  const parsed = await callGeminiJson(ai, model, prompt, KETELITIAN_SCHEMA, 'ketelitian');

  const names = Array.isArray(parsed?.names)
    ? parsed.names.map((s) => String(s || '').trim()).filter((s) => s.length >= 6 && s.length <= 55)
    : [];
  const addresses = Array.isArray(parsed?.addresses)
    ? parsed.addresses.map((s) => String(s || '').trim()).filter((s) => s.length >= 6 && s.length <= 55)
    : [];

  console.log(`  ✅ Tes Ketelitian: diterima ${names.length} nama/instansi & ${addresses.length} alamat.`);
  return { names, addresses };
}

/**
 * Menghasilkan paket baru Psikotes Hafalan Kata (IST ME - Merkaufgaben).
 * Setiap paket terdiri dari 5 kategori × 5 kata (25 kata total) dengan huruf awalan unik A–Z.
 */
export async function generateMemorySets({
  apiKey,
  model = process.env.GEMINI_MODEL || DEFAULT_MODEL,
  existingCategoryNames = [],
  setCount = 2
}) {
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY tidak ditemukan untuk generateMemorySets.');
  }

  const ai = new GoogleGenAI({ apiKey });
  const excludeCats = existingCategoryNames.slice(-60).join(', ');

  const prompt = `Anda adalah penyusun soal Psikotes Hafalan Kata standar IST Subtes ME (Merkaufgaben) berbahasa Indonesia.
Buatlah tepat ${setCount} paket hafalan kata baru yang berbeda tema satu sama lain.

Aturan KETAT untuk SETIAP paket:
1. Terdiri dari TEPAT 5 kategori unik (contoh tema: SAYURAN, NEGARA, OLAHRAGA, PAKAIAN, PLANET/ANTARIKSA, REMPAH, LAUT/IKAN, ELEKTRONIK, PEKERJAAN, PENYAKIT, BAHAN BANGUNAN, WARNA, MINERAL, DOKUMEN, dsb.).
2. JANGAN mengulangi kategori yang sudah dipakai sebelumnya: [${excludeCats}].
3. Setiap kategori memiliki:
   - "name": HURUF KAPITAL (1-2 kata).
   - "icon": tepat 1 emoji yang sesuai.
   - "words": TEPAT 5 kata Bahasa Indonesia baku yang umum dikenal (1 kata, huruf kapital di awal, contoh: "Wortel", "Bayam").
4. ATURAN KUNCI IST ASLI: Dari total 25 kata dalam 1 paket, usahakan SETIAP kata memiliki HURUF AWAL YANG BERBEDA (menggunakan 25 huruf unik dari A sampai Z, kecuali X; minimal 23 huruf awal berbeda dalam 1 paket) agar pertanyaan "Kata berawalan huruf X termasuk kategori..." tidak ambigu!
5. Pastikan tidak ada kata ganda dalam satu paket dan setiap kata jelas termasuk kategorinya.`;

  console.log(`  🤖 Meminta Gemini (${model}) membuat ${setCount} paket baru Psikotes Hafalan Kata (IST ME)...`);
  const parsed = await callGeminiJson(ai, model, prompt, MEMORY_SETS_SCHEMA, 'memorySets');

  const rawSets = Array.isArray(parsed?.sets) ? parsed.sets : [];
  const normalized = [];

  for (const s of rawSets) {
    if (!Array.isArray(s?.categories) || s.categories.length !== 5) continue;

    const cleanCategories = [];
    let validCatCount = 0;

    for (const cat of s.categories) {
      const name = String(cat?.name || '').trim().toUpperCase();
      const icon = String(cat?.icon || '📌').trim() || '📌';
      const words = Array.isArray(cat?.words)
        ? cat.words.map(toTitleCase).filter((w) => /^[A-Za-z][A-Za-z\s-]{1,24}$/.test(w))
        : [];

      if (!name || words.length !== 5) continue;
      cleanCategories.push({ name, icon, words });
      validCatCount++;
    }

    if (validCatCount !== 5) continue;

    const catTitleList = cleanCategories
      .map((c) => c.name.charAt(0) + c.name.slice(1).toLowerCase())
      .join(', ');

    normalized.push({
      themeLabel: String(s.themeLabel || 'IST Ekspansi').trim(),
      catTitleList,
      categories: cleanCategories,
      source: 'gemini'
    });
  }

  console.log(`  ✅ Hafalan Kata: diterima ${normalized.length}/${setCount} paket kandidat.`);
  return normalized;
}
