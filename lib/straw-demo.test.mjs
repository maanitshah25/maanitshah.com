import assert from "node:assert/strict";
import test from "node:test";
import { SCHEDULE, proposeEmployee, scheduledHours, strawReducer } from "./straw-demo.ts";

const run = (...actions) => actions.reduce(strawReducer, "open");

test("the sample week has exactly one open shift, on Saturday morning", () => {
  assert.equal(SCHEDULE.flat().filter((cell) => cell === null).length, 1);
  assert.equal(SCHEDULE[0][2], null);
});

test("proposes the free employee with the fewest hours", () => {
  assert.deepEqual(proposeEmployee(), { name: "Employee B", hours: 4 });
  assert.ok(scheduledHours("Employee A") > 4);
});

test("never proposes someone who is not free", () => {
  const employees = [
    { name: "Employee A", freeForOpenShift: true },
    { name: "Employee D", freeForOpenShift: false },
  ];
  assert.equal(proposeEmployee(employees).name, "Employee A");
});

test("only a confirmed proposal fills the shift", () => {
  assert.equal(run("confirm"), "open");
  assert.equal(run("ask"), "proposed");
  assert.equal(run("ask", "confirm"), "filled");
  assert.equal(run("ask", "decline"), "declined");
  assert.equal(run("ask", "decline", "confirm"), "declined");
});

test("reset opens the shift again", () => {
  assert.equal(run("ask", "confirm", "reset"), "open");
  assert.equal(run("ask", "decline", "reset"), "open");
});
