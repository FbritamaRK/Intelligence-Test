/**
 * Wrapper CLI untuk engine deret angka deterministik & dinamis.
 * Seluruh logika matematika murni tinggal di data/math-series-engine.js
 * agar dapat dipakai bersama oleh script CLI maupun browser secara real-time.
 */

export {
  generateStaticMathSeriesQuestions as generateMathSeriesQuestions,
  generateDynamicMathSeriesQuestions
} from '../../data/math-series-engine.js';
