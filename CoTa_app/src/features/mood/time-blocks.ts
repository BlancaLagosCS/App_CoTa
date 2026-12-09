/**
 * Mood check-in reward blocks (see CLAUDE.md, "Mood check-in time blocks"):
 *   morning 5:00-12:59, afternoon 13:00-18:59, night 19:00-4:59.
 */

export type TimeBlock = 'morning' | 'afternoon' | 'night';

export function getTimeBlock(date: Date): TimeBlock {
  const hour = date.getHours();
  if (hour >= 5 && hour < 13) return 'morning';
  if (hour >= 13 && hour < 19) return 'afternoon';
  return 'night';
}

const BLOCK_NAME: Record<TimeBlock, string> = {
  morning: 'de la mañana',
  afternoon: 'de la tarde',
  night: 'de la noche',
};

const NEXT_BLOCK_START: Record<TimeBlock, string> = {
  morning: '13:00',
  afternoon: '19:00',
  night: '5:00',
};

/** Toast text after earning the check-in point, e.g. "Ganaste tu gotita de la mañana. ..." */
export function rewardMessage(date: Date): string {
  const block = getTimeBlock(date);
  return `Ganaste tu gotita ${BLOCK_NAME[block]}. La próxima se puede ganar desde las ${NEXT_BLOCK_START[block]}.`;
}
