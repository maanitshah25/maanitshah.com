import assert from "node:assert/strict";
import test from "node:test";
import { ATHLETES, DAYS, compareLatest, plot } from "./asai-demo.ts";

const status = (name, metric) => compareLatest(ATHLETES[name][metric]).status;

test("compares the latest reading with the athlete's own range", () => {
  assert.equal(status("Athlete A", "sleep"), "In usual range");
  assert.equal(status("Athlete B", "sleep"), "Below usual");
  assert.equal(status("Athlete B", "restingHr"), "Above usual");
  assert.equal(compareLatest({ usual: [5, 8], readings: [8] }).status, "In usual range");
});

test("every series has a reading per day and stays inside the chart", () => {
  for (const series of Object.values(ATHLETES).flatMap(Object.values)) {
    assert.equal(series.readings.length, DAYS.length);
    const { band, points } = plot(series);
    assert.ok(band.top >= 10 && band.height > 0 && band.top + band.height <= 90.001);
    for (const { x, y } of points) assert.ok(x > 0 && x < 100 && y >= 9.999 && y <= 90.001);
  }
});
