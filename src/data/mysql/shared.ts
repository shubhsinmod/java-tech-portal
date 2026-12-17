import type { TechLevel, TechTopic } from '../technologies'

export type SqlTopicTuple = [
  shortLabel: string,
  title: string,
  definition: string,
  keyPoints: string[],
  codeExample: string,
  codeOutput: string,
  tools?: string[],
]

export function buildMysqlPhase(
  phaseNum: number,
  group: string,
  level: TechLevel,
  items: SqlTopicTuple[],
): TechTopic[] {
  return items.map(([shortLabel, title, definition, keyPoints, codeExample, codeOutput, tools], idx) => ({
    id: `mysql-p${phaseNum}-${idx + 1}`,
    trackId: 'mysql',
    group,
    shortLabel,
    title,
    level,
    summary: definition.split('.')[0] + '.',
    definition,
    keyPoints,
    codeTitle: `${title.replace(/[^A-Za-z0-9]+/g, '_').toLowerCase()}.sql`,
    codeExample,
    codeOutput,
    tools: tools ?? ['MySQL 8', `Phase ${phaseNum}`],
  }))
}
