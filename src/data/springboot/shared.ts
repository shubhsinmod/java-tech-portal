import type { TechLevel, TechTopic } from '../technologies'

export type SbTopicTuple = [
  shortLabel: string,
  title: string,
  definition: string,
  keyPoints: string[],
  codeExample: string,
  codeOutput: string,
  tools?: string[],
]

export function buildSbPhase(
  phaseNum: number,
  group: string,
  level: TechLevel,
  items: SbTopicTuple[],
): TechTopic[] {
  return items.map(([shortLabel, title, definition, keyPoints, codeExample, codeOutput, tools], idx) => ({
    id: `sb-p${phaseNum}-${idx + 1}`,
    trackId: 'springboot',
    group,
    shortLabel,
    title,
    level,
    summary: definition.split('.')[0] + '.',
    definition,
    keyPoints,
    codeTitle: `${title.replace(/[^A-Za-z0-9]+/g, '')}.java`,
    codeExample,
    codeOutput,
    tools: tools ?? ['Spring Boot 3', 'Java 21', `Phase ${phaseNum}`],
  }))
}
