// Sample data for the Straw prototype. Everyone and everything here is made up.
export const DAYS = ["Thu", "Fri", "Sat"] as const;
export const SHIFTS = [
  { name: "Morning", hours: "8 to 12" },
  { name: "Afternoon", hours: "12 to 4" },
] as const;
export const SHIFT_HOURS = 4;

export type Employee = { name: string; freeForOpenShift: boolean };

export const EMPLOYEES: Employee[] = [
  { name: "Employee A", freeForOpenShift: true },
  { name: "Employee B", freeForOpenShift: true },
  { name: "Employee C", freeForOpenShift: false },
];

// One row per shift, one column per day. The null is the open Saturday morning.
export const SCHEDULE: (string | null)[][] = [
  ["Employee A", "Employee A", null],
  ["Employee B", "Employee C", "Employee C"],
];

export const scheduledHours = (name: string, schedule = SCHEDULE) =>
  schedule.flat().filter((assigned) => assigned === name).length * SHIFT_HOURS;

// Best fit: free for the open shift, then the fewest hours already scheduled.
export function proposeEmployee(employees = EMPLOYEES, schedule = SCHEDULE) {
  const [best] = employees
    .filter((employee) => employee.freeForOpenShift)
    .map(({ name }) => ({ name, hours: scheduledHours(name, schedule) }))
    .sort((a, b) => a.hours - b.hours);
  return best;
}

export type StrawStep = "open" | "proposed" | "filled" | "declined";
export type StrawAction = "ask" | "confirm" | "decline" | "reset";

// Only a confirmed proposal can fill the shift.
export function strawReducer(step: StrawStep, action: StrawAction): StrawStep {
  if (action === "reset") return "open";
  if (action === "ask" && step === "open") return "proposed";
  if (action === "confirm" && step === "proposed") return "filled";
  if (action === "decline" && step === "proposed") return "declined";
  return step;
}
