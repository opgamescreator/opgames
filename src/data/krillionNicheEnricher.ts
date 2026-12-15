import { CompactAnswerTuple, normalizeAnswerText } from './krillionTypes';
import { NICHE_EXPANSIONS_CORE } from './krillionNicheExpansionsCore';
import { NICHE_EXPANSIONS_ARCHIVE_1 } from './krillionNicheExpansionsArchive1';
import { NICHE_EXPANSIONS_ARCHIVE_2 } from './krillionNicheExpansionsArchive2';
import { NICHE_EXPANSIONS_GEO } from './krillionNicheExpansionsGeo';
import { NICHE_EXPANSIONS_MOVIES_SPORTS } from './krillionNicheExpansionsMoviesSports';
import { NICHE_EXPANSIONS_DEEP } from './krillionNicheExpansionsDeep';
import { NICHE_EXPANSIONS_DEEP_2 } from './krillionNicheExpansionsDeep2';

const EXPANSION_LAYERS: Array<Record<string, CompactAnswerTuple[]>> = [
  NICHE_EXPANSIONS_CORE,
  NICHE_EXPANSIONS_ARCHIVE_1,
  NICHE_EXPANSIONS_ARCHIVE_2,
  NICHE_EXPANSIONS_GEO,
  NICHE_EXPANSIONS_MOVIES_SPORTS,
  NICHE_EXPANSIONS_DEEP,
  NICHE_EXPANSIONS_DEEP_2
];

export const NICHE_EXPANSIONS_ALL: Record<string, CompactAnswerTuple[]> = (() => {
  const merged: Record<string, CompactAnswerTuple[]> = {};
  for (const layer of EXPANSION_LAYERS) {
    for (const [prompt, tuples] of Object.entries(layer)) {
      if (!merged[prompt]) {
        merged[prompt] = [...tuples];
      } else {
        merged[prompt].push(...tuples);
      }
    }
  }
  return merged;
})();

/**
 * Merges base round answers with niche/deep-cut expansion answers.
 * Preserves original answers, tiers, and custom 'k' quips first, then appends
 * non-duplicate expansion entries deduplicated via normalizeAnswerText.
 */
export function enrichRoundAnswers(
  promptText: string,
  baseAnswers: CompactAnswerTuple[]
): CompactAnswerTuple[] {
  const extra = NICHE_EXPANSIONS_ALL[promptText];
  if (!extra || extra.length === 0) return baseAnswers;

  const seen = new Set<string>();
  const out: CompactAnswerTuple[] = [];

  for (let i = 0; i < baseAnswers.length; i++) {
    const entry = baseAnswers[i];
    const norm = normalizeAnswerText(entry[0]);
    if (norm && !seen.has(norm)) {
      seen.add(norm);
    }
    out.push(entry);
  }

  for (let i = 0; i < extra.length; i++) {
    const entry = extra[i];
    const norm = normalizeAnswerText(entry[0]);
    if (!norm || seen.has(norm)) continue;
    seen.add(norm);
    out.push(entry);
  }

  return out;
}
