/**
 * The 5 mood faces and their default emotion words.
 *
 * TEMPORARY sample data: in Part 2 this comes from the backend (tables `moods` and `emotions`).
 * Words use "/a" while the user's gender is unknown; once it is known, the backend
 * will send the matching form (e.g. "Angustiada" or "Angustiado").
 */

export type MoodScore = 1 | 2 | 3 | 4 | 5;

export type Mood = {
  score: MoodScore;
  /** Never shown under the face; used by screen readers and in the summary card. */
  label: string;
  /** Low moods (1-2) offer a self-regulation exercise and multiply points. */
  isLow: boolean;
  words: string[];
};

/** Ordered from the lowest mood to the highest, as shown on screen (left to right). */
export const MOODS: Mood[] = [
  {
    score: 1,
    label: 'Muy mal',
    isLow: true,
    words: ['Angustiado/a', 'Ansioso/a', 'Abrumado/a', 'Asustado/a', 'Agotado/a', 'Frustrado/a'],
  },
  {
    score: 2,
    label: 'Mal',
    isLow: true,
    words: ['Triste', 'Desanimado/a', 'Solo/a', 'Decepcionado/a', 'Cansado/a', 'Nostálgico/a'],
  },
  {
    score: 3,
    label: 'Más o menos',
    isLow: false,
    words: ['Tranquilo/a', 'Pensativo/a', 'Aburrido/a', 'Distraído/a', 'Indiferente', 'Estable'],
  },
  {
    score: 4,
    label: 'Bien',
    isLow: false,
    words: ['Contento/a', 'Agradecido/a', 'Relajado/a', 'Satisfecho/a', 'Optimista', 'Cariñoso/a'],
  },
  {
    score: 5,
    label: 'Muy bien',
    isLow: false,
    words: ['Emocionado/a', 'Entusiasmado/a', 'Orgulloso/a', 'Motivado/a', 'Inspirado/a', 'Eufórico/a'],
  },
];

export function getMood(score: MoodScore): Mood {
  return MOODS[score - 1];
}
