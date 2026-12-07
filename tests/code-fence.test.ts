import { test, expect } from 'claude-code/testing'

// A fenced block goes to the engine's Markdown, as a stock reply draws it. Through Code, a line of
// about 2000 characters or more was cut on screen with "… [+N chars]" and wrapped mid-word.
test('a fenced block keeps a very long line whole', async ($, on) => {
  on('ui.render', { component: 'AssistantMessage' }, () => null as any)
  const line = '/compact ' + 'keep the open items and the plan; '.repeat(80) + 'END'
  const tree = await $.ui.render({
    surface: 'terminal', component: 'AssistantMessage', requestId: 'm4',
    props: { text: 'Paste this:\n\n```\n' + line + '\n```', isFirstOfReply: true },
  } as any)
  const json = JSON.stringify(tree)
  expect(json).toContain(JSON.stringify('```\n' + line + '\n```').slice(1, -1))
})

test('a fenced block keeps its language tag', async ($, on) => {
  on('ui.render', { component: 'AssistantMessage' }, () => null as any)
  const tree = await $.ui.render({
    surface: 'terminal', component: 'AssistantMessage', requestId: 'm5',
    props: { text: '```python\ndef f(x):\n    return x * 2\n```', isFirstOfReply: true },
  } as any)
  expect(JSON.stringify(tree)).toContain(JSON.stringify('```python\ndef f(x):\n    return x * 2\n```').slice(1, -1))
})
