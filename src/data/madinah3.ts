/* Madinah Arabic Book 3 — pages 5–40 (Lesson 1 to Lesson 3, Exercise 25). */
import type { Entry } from './schema';
import { MADINAH_L1 } from './madinah3-l1';
import { MADINAH_L2 } from './madinah3-l2';
import { MADINAH_L3 } from './madinah3-l3';

export const MADINAH3_ENTRIES: Entry[] = [...MADINAH_L1, ...MADINAH_L2, ...MADINAH_L3];
