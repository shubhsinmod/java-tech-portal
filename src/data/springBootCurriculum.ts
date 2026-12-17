import type { TechTopic } from './technologies'
import { SB_P1_TO_P5 } from './springboot/phases1to5'
import { SB_P6_TO_P10 } from './springboot/phases6to10'
import { SB_P11_TO_P14 } from './springboot/phases11to14'

export const SPRINGBOOT_CURRICULUM_TOPICS: TechTopic[] = [
  ...SB_P1_TO_P5,
  ...SB_P6_TO_P10,
  ...SB_P11_TO_P14,
]
