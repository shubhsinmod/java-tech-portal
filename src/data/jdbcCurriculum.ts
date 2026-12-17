import { JDBC_P1_TO_P4 } from './jdbc/phases1to4'
import { JDBC_P5_TO_P8 } from './jdbc/phases5to8'
import { JDBC_P9_TO_P12 } from './jdbc/phases9to12'
import type { TechTopic } from './technologies'

export const JDBC_CURRICULUM_TOPICS: TechTopic[] = [
  ...JDBC_P1_TO_P4,
  ...JDBC_P5_TO_P8,
  ...JDBC_P9_TO_P12,
]
