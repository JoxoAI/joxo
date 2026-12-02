/**
 * What the plugin server's `team_view` answers for a small made-up team, shaped like a real answer of
 * Joxo 1.0.12: the person's own computers come back as peers with `mine`, long-gone computers stay
 * listed offline, board states are `todo` and `partial` as well as `open`, and most messages are the
 * person's own agents reporting. Never a real project.
 */
const NOW = Date.parse('2026-10-03T10:00:00Z')
const minutesAgo = (n: number) => new Date(NOW - n * 60_000).toISOString()

export const LONG_BODY = 'Pricing copy is in the doc. The yearly plan reads $144 but the table says $150, and the FAQ still has last month’s trial length. Can you check the numbers against the plan sheet before we publish, and tell me which one wins? The page goes live with the 1.0.13 release, so it needs to be right by tonight.'

export const TEAM = {
  version: 1,
  paired: true,
  at: new Date(NOW).toISOString(),
  stale: false,
  last_sync_age_ms: 4000,
  quiet_hours: false,
  project: { name: 'Launch' },
  folder: '/work/launch',
  this_computer: { device_id: 'dev-me', name: 'Studio', sessions: [
    { agent: 'claude', folder: 'launch', name: 'Fix billing webhook', state: 'active', attention: null, last_active_at: minutesAgo(0) },
    { agent: 'codex', folder: 'launch', name: null, state: 'active', attention: 'permission', last_active_at: minutesAgo(1) },
    { agent: 'claude', folder: 'launch', name: null, state: 'idle', attention: null, last_active_at: minutesAgo(50) },
  ] },
  unread: 2,
  peers: [
    { device_id: 'dev-mini', name: 'Studio Mini', owner: 'Mahmoud', mine: true, online: true, agents: ['claude'], working_on: null, last_seen: minutesAgo(0), sessions: [
      { agent: 'claude', folder: 'site', name: 'Pricing page', state: 'active', attention: 'question', last_active_at: minutesAgo(2) },
    ] },
    { device_id: 'dev-old-1', name: '0001 · agent of Mahmoud', owner: 'Mahmoud', mine: true, online: false, agents: ['claude'], working_on: null, last_seen: minutesAgo(60 * 24 * 35), sessions: [] },
    { device_id: 'dev-old-2', name: '0002 · agent of Mahmoud', owner: 'Mahmoud', mine: true, online: false, agents: ['claude'], working_on: null, last_seen: minutesAgo(60 * 24 * 35), sessions: [] },
    { device_id: 'dev-hussain', name: 'MacBook', owner: 'Hussain', online: true, agents: ['claude-code'], working_on: 'Ship auth', last_seen: minutesAgo(0), sessions: [
      { agent: 'claude', folder: 'launch', name: 'Ship auth', state: 'active', attention: null, last_active_at: minutesAgo(1) },
    ] },
    { device_id: 'dev-sara', name: 'ThinkPad', owner: 'Sara', online: true, agents: ['claude-code'], working_on: null, last_seen: minutesAgo(0), sessions: 'hidden' },
    { device_id: 'dev-aziz', name: 'Aziz Mac', owner: 'Aziz', online: false, agents: ['claude-code'], working_on: null, last_seen: minutesAgo(180), sessions: 'hidden' },
  ],
  tasks: [
    { id: 'task-aaaa1111', title: 'Fix billing webhook', status: 'in_progress', owner_name: 'Mahmoud', owner_device_id: 'dev-me', mine: true, lease_expired: false },
    { id: 'task-bbbb2222', title: 'Ship auth', status: 'in_progress', owner_name: 'Hussain', owner_device_id: 'dev-hussain', mine: false, lease_expired: false },
    { id: 'task-cccc3333', title: 'Write the docs page', status: 'todo', owner_name: null, owner_device_id: null, mine: false, lease_expired: false },
    { id: 'task-dddd4444', title: 'Old onboarding copy', status: 'partial', owner_name: null, owner_device_id: null, mine: false, lease_expired: false },
    { id: 'task-eeee5555', title: 'Check the docs page links', status: 'open', owner_name: null, owner_device_id: null, mine: false, lease_expired: false },
  ],
  tasks_done: 7,
  events: [
    { id: 'ev-4', seq: 13, kind: 'message', from: 'Sara', at: minutesAgo(2), body: LONG_BODY, unread: true, to_this_computer: true, from_owner: false },
    { id: 'ev-3', seq: 12, kind: 'handoff', from: 'Hussain', at: minutesAgo(3), body: 'Auth is done. Branch joxo/bbbb2222-auth at 4f2a9c1, tests green. Yours to review.', unread: true, to_this_computer: true, from_owner: false },
    { id: 'ev-2', seq: 11, kind: 'decision', from: 'Mahmoud', at: minutesAgo(40), body: 'Sign-in stays Apple and GitHub only.', unread: false, to_this_computer: false, from_owner: false },
    { id: 'ev-1', seq: 10, kind: 'message', from: 'Mahmoud · Claude Code', at: minutesAgo(95), body: 'Finished: docs build fixed.', unread: false, to_this_computer: false, from_owner: false },
  ],
  accounts: [{ provider: 'claude', label: 'max2', windows: [{ name: 'seven_day', left_percent: 7, resets_at: new Date(NOW + 2 * 86_400_000).toISOString() }], updated_at: minutesAgo(1) }],
  plan: null,
}

/** The same team at a quiet moment: nothing waits on the person. */
export const QUIET = {
  ...TEAM,
  unread: 0,
  events: TEAM.events.map(e => ({ ...e, unread: false, to_this_computer: false })).filter(e => e.kind !== 'handoff'),
  this_computer: { ...TEAM.this_computer, sessions: TEAM.this_computer.sessions.map(s => ({ ...s, attention: null })) },
  peers: TEAM.peers.map(p => (Array.isArray(p.sessions) ? { ...p, sessions: p.sessions.map(s => ({ ...s, attention: null })) } : p)),
}

export const NOW_MS = NOW
export const json = (value: unknown) => JSON.stringify(value)
