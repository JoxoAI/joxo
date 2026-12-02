import { expect, mock, test } from 'claude-code/testing'
import type { Engine } from 'claude-code/testing'

import { NOW_MS, TEAM, json } from './fixtures'
import { textOf } from './render-text'

/**
 * Text captures of what the mod draws, laid out the way a terminal would (no color). They print
 * between `=== capture <name> ===` markers so a run can be saved: claude plugin test . | tee run.txt
 */
/** The test environment has no console type of its own; its output is what `claude plugin test` prints. */
declare const console: { log: (...args: unknown[]) => void }

const BAND = { hasSurvey: false, isCollapsed: false, isWorking: false, maxRows: 4, bodyColumns: 110, scroll: { offset: 0, bodyRows: 4 }, view: {} }
const PANE = { title: 'Joxo', isFocused: true, bodyColumns: 100, placement: 'dock', scroll: { offset: 0, bodyRows: 60 }, view: {} } as const

test('captures: band, pane and the pane opened in place, on the terminal and in the desktop app', async ($: Engine, on) => {
  mock.clock(on, { now: NOW_MS })
  mock.store(on, {})
  const statuses: (string | undefined)[] = []
  on('session.cwd', () => ({ value: '/work/launch' }))
  on('session.surfaces', () => ({ value: [] }))
  on('ui.status', (_$, e) => { statuses.push(e.text); return { value: undefined } })
  on('mcp.call', () => ({ value: { content: [{ type: 'text', text: json(TEAM) }], isError: false } }))
  await $.command.run({ command: 'team', args: '' } as Parameters<Engine['command']['run']>[0])
  console.log(`=== capture status ===\n${String(statuses.at(-1))}\n=== end ===`)
  for (const surface of ['terminal', 'desktop'] as const) {
    const band = await $.ui.mount({ plugin: 'joxo', surface, component: 'AbovePrompt', props: BAND })
    const pane = await $.ui.mount({ plugin: 'joxo', surface, component: 'Pane', props: PANE, requestId: 'joxo' })
    console.log(`=== capture band-${surface} ===\n${textOf(await band.drawn())}\n=== end ===`)
    console.log(`=== capture pane-${surface} ===\n${textOf(await pane.drawn())}\n=== end ===`)
    if (surface === 'terminal') {
      await pane.press({ key: 'more-ev-4' })
      await pane.press({ key: 'toggle-offline' })
      console.log(`=== capture pane-opened-${surface} ===\n${textOf(await pane.drawn())}\n=== end ===`)
    }
    await band.unmount()
    await pane.unmount()
  }
  expect(statuses.at(-1)).toBe('Joxo · Launch · 2 need you · 2 new')
})
