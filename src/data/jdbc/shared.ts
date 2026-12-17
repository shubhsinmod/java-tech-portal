import type { TechLevel, TechTopic } from '../technologies'

export type JdbcTopicTuple = [
  shortLabel: string,
  title: string,
  definition: string,
  keyPoints: string[],
  codeExample: string,
  codeOutput: string,
  tools?: string[],
]

export function buildJdbcPhase(
  phaseNum: number,
  group: string,
  level: TechLevel,
  items: JdbcTopicTuple[],
): TechTopic[] {
  return items.map(([shortLabel, title, definition, keyPoints, codeExample, codeOutput, tools], idx) => ({
    id: `jdbc-p${phaseNum}-${idx + 1}`,
    trackId: 'jdbc',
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
    tools: tools ?? ['JDBC 4.3', 'Java 21', `Phase ${phaseNum}`],
  }))
}
