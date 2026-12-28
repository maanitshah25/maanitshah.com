export const SESSION_MS = 25 * 60 * 1000;
export const SESSIONS_PER_SET = 4;

// `elapsed` is all focus time so far. The clock, session dots and points are
// all derived from it, so they can never disagree.
export type Pomodoro = { elapsed: number; running: boolean };
export type PomodoroAction = { type: "toggle" } | { type: "reset" } | { type: "tick"; ms: number };

export const INITIAL_POMODORO: Pomodoro = { elapsed: 0, running: false };

export function pomodoroReducer(state: Pomodoro, action: PomodoroAction): Pomodoro {
  if (action.type === "reset") return INITIAL_POMODORO;
  if (action.type === "toggle") return { ...state, running: !state.running };
  if (!state.running) return state;
  // Stop exactly at the end of a session, however late the tick arrives.
  const end = (Math.floor(state.elapsed / SESSION_MS) + 1) * SESSION_MS;
  const elapsed = Math.min(state.elapsed + action.ms, end);
  return { elapsed, running: elapsed < end };
}

export function readPomodoro({ elapsed }: Pomodoro) {
  const sessions = Math.floor(elapsed / SESSION_MS);
  const remaining = (sessions + 1) * SESSION_MS - elapsed;
  const seconds = Math.ceil(remaining / 1000);
  return {
    clock: `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`,
    progress: 1 - remaining / SESSION_MS,
    points: Math.floor(elapsed / 60000),
    sessions,
    dots: sessions === 0 ? 0 : ((sessions - 1) % SESSIONS_PER_SET) + 1,
  };
}
