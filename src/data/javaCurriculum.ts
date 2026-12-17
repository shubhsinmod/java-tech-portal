import { JAVA_L1_TO_L4 } from './java/levels1to4'
import { JAVA_L5_TO_L8 } from './java/levels5to8'
import { JAVA_L9_TO_L12 } from './java/levels9to12'
import type { TechTopic } from './technologies'

export const JAVA_CURRICULUM_TOPICS: TechTopic[] = [
  ...JAVA_L1_TO_L4,
  ...JAVA_L5_TO_L8,
  ...JAVA_L9_TO_L12,
]
