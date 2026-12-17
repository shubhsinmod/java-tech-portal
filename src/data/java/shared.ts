import type { TechLevel, TechTopic } from '../technologies'

export type TopicTuple = [
  shortLabel: string,
  title: string,
  definition: string,
  keyPoints: string[],
  codeExample: string,
  codeOutput: string,
  tools?: string[],
]

export function buildJavaLevel(
  levelNum: number,
  group: string,
  level: TechLevel,
  items: TopicTuple[],
): TechTopic[] {
  return items.map(([shortLabel, title, definition, keyPoints, codeExample, codeOutput, tools], idx) => ({
    id: `java-l${levelNum}-${idx + 1}`,
    trackId: 'java',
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
    tools: tools ?? ['Java 21', `Level ${levelNum}`],
  }))
}
