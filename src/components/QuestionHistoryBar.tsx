import figures from 'figures'
import React, { useMemo, useState } from 'react'
import { useTerminalSize } from '../hooks/useTerminalSize.js'
import { Box, Text } from '../ink.js'
import type { Message } from '../types/message.js'
import { truncateToWidth } from '../utils/format.js'
import { getContentText, stripPromptXMLTags } from '../utils/messages.js'
import { selectableUserMessagesFilter } from './MessageSelector.js'

type Props = {
  messages: Message[]
}

function questionText(message: Message): string | null {
  if (!selectableUserMessagesFilter(message)) return null
  const content = getContentText(message.message.content)
  if (!content) return null
  const normalized = stripPromptXMLTags(content).replace(/\s+/g, ' ').trim()
  return normalized || null
}

export function QuestionHistoryBar({ messages }: Props): React.ReactNode {
  const [expanded, setExpanded] = useState(false)
  const { columns } = useTerminalSize()
  const questions = useMemo(
    () => messages.map(questionText).filter((text): text is string => text !== null).reverse(),
    [messages],
  )

  if (questions.length === 0) return null

  const toggle = () => setExpanded(value => !value)
  return (
    <Box flexDirection="column" flexShrink={0} width="100%">
      <Box width="100%" paddingX={1} backgroundColor="gray" onClick={toggle}>
        <Text bold>{expanded ? figures.arrowDown : figures.arrowRight} </Text>
        <Text>{truncateToWidth(questions[0]!, Math.max(8, columns - 6))}</Text>
      </Box>
      {expanded && (
        <Box flexDirection="column" width="100%" paddingX={2} borderStyle="single" borderTop={false}>
          {questions.map((question, index) => (
            <Text key={`${index}:${question}`}>
              {truncateToWidth(question, Math.max(8, columns - 5))}
            </Text>
          ))}
        </Box>
      )}
    </Box>
  )
}
