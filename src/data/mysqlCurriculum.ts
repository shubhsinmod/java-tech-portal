import { MYSQL_P1_TO_P4 } from './mysql/phases1to4'
import { MYSQL_P5_TO_P8 } from './mysql/phases5to8'
import { MYSQL_P9_TO_P12 } from './mysql/phases9to12'
import type { TechTopic } from './technologies'

export const MYSQL_CURRICULUM_TOPICS: TechTopic[] = [
  ...MYSQL_P1_TO_P4,
  ...MYSQL_P5_TO_P8,
  ...MYSQL_P9_TO_P12,
]
