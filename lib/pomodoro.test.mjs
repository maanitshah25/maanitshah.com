import assert from "node:assert/strict";
import test from "node:test";
import { INITIAL_POMODORO, SESSION_MS, pomodoroReducer, readPomodoro } from "./pomodoro.ts";

const run = (state, ...actions) => actions.reduce(pomodoroReducer, state);
const start = { type: "toggle" };
const tick = (ms) => ({ type: "tick", ms });

test("starts at 25:00 with nothing earned", () => {
  assert.deepEqual(readPomodoro(INITIAL_POMODORO), { clock: "25:00", progress: 0, points: 0, sessions: 0, dots: 0 });
});

test("only counts down while running", () => {
  assert.equal(run(INITIAL_POMODORO, tick(5000)).elapsed, 0);
  assert.equal(readPomodoro(run(INITIAL_POMODORO, start, tick(1000))).clock, "24:59");
  assert.equal(readPomodoro(run(INITIAL_POMODORO, start, tick(1000), start, tick(9000))).clock, "24:59");
});

test("earns one point per focused minute", () => {
  assert.equal(readPomodoro(run(INITIAL_POMODORO, start, tick(59_999))).points, 0);
  assert.equal(readPomodoro(run(INITIAL_POMODORO, start, tick(180_000))).points, 3);
});

test("a late tick stops at the end of the session", () => {
  const state = run(INITIAL_POMODORO, start, tick(SESSION_MS * 3));
  assert.deepEqual(state, { elapsed: SESSION_MS, running: false });
  assert.deepEqual(readPomodoro(state), { clock: "25:00", progress: 0, points: 25, sessions: 1, dots: 1 });
});

test("dots fill to four, then start a new set", () => {
  const dots = [1, 4, 5].map((n) => readPomodoro({ elapsed: SESSION_MS * n, running: false }).dots);
  assert.deepEqual(dots, [1, 4, 1]);
});

test("reset clears everything", () => {
  assert.deepEqual(run(INITIAL_POMODORO, start, tick(90_000), { type: "reset" }), INITIAL_POMODORO);
});
