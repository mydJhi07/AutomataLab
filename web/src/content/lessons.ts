import { cc } from './cc';
import { tm } from './tm';
import { ug } from './ug';
import { foundations, type Lesson } from './foundations';
import { csg } from './csg';
export const lessons: Record<string, Lesson[]> = { foundation: foundations, csg, ug, tm, cc };
