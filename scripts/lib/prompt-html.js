/**
 * Helper pembentuk promptHtml yang aman (HTML-escaped) dan seragam
 * dengan struktur tampilan CSS di style.css & app.js.
 */

export function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export function buildAnalogiHtml(part1, part2Prefix) {
  const safePart1 = escapeHtml(part1);
  const safePrefix = escapeHtml(part2Prefix);
  return `
        <div class="analogy-row">
          <span class="analogy-part">${safePart1}</span>
          <span class="analogy-eq">=</span>
          <span class="analogy-part">${safePrefix} - <span class="analogy-blank">....</span></span>
        </div>
      `.trim();
}

export function buildSinonimHtml(word) {
  const safeWord = escapeHtml(word.toUpperCase());
  return `
        <div class="vocab-prompt-block">
          <span class="vocab-label">Pilihlah kata yang bersinonim dengan:</span>
          <span class="vocab-target">${safeWord} = ....</span>
        </div>
      `.trim();
}

export function buildAntonimHtml(word) {
  const safeWord = escapeHtml(word.toUpperCase());
  return `
        <div class="vocab-prompt-block">
          <span class="vocab-label">Pilihlah lawan kata (antonim) dari:</span>
          <span class="vocab-target antonim-target">${safeWord} &ne; ....</span>
        </div>
      `.trim();
}

export function buildLogikaHtml(premises, questionText) {
  const premiseItems = premises
    .map((p, i) => `<p class="logic-premise"><span class="logic-premise-num">P${i + 1}:</span> ${escapeHtml(p)}</p>`)
    .join('');
  const safeQuestion = escapeHtml(questionText || 'Kesimpulan yang paling tepat adalah...');
  return `
        <div class="vocab-prompt-block logic-prompt-block">
          <span class="vocab-label">Penalaran Deduktif / Silogisme:</span>
          <div class="logic-premises-box">${premiseItems}</div>
          <p class="logic-question-line">${safeQuestion}</p>
        </div>
      `.trim();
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
