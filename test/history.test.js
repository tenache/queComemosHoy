// Tests for 🕘 Historial (#56): which meals it shows, in what order.

import assert from 'node:assert/strict';
import { test } from 'node:test';

import { ACTIONS } from '../js/scoring.js';
import { HISTORY_MAX, defaultState, recentMeals } from '../js/state.js';

const T0 = new Date(2026, 11, 1, 21, 0, 0).getTime();
const HOUR = 60 * 60 * 1000;

function setup() {
  const state = defaultState();
  const main = state.dishes.find((d) => d.role === 'main' && d.sides.length > 0);
  const other = state.dishes.find((d) => d.role === 'main' && d.id !== main.id);
  return { state, main, side: state.dishes.find((d) => d.id === main.sides[0]), other };
}

test('recentMeals: only meals (cook, cook anyway, pick), newest first, with their side', () => {
  const { state, main, side, other } = setup();
  const events = [
    { dishId: main.id, action: ACTIONS.COOK, time: T0 - 3 * HOUR, missing: [], sideId: side.id },
    { dishId: other.id, action: ACTIONS.REJECT, time: T0 - 2 * HOUR, missing: [] },
    { dishId: other.id, action: ACTIONS.MISSING_REJECT, time: T0 - 2 * HOUR, missing: ['x'] },
    { dishId: other.id, action: ACTIONS.PICK, time: T0 - HOUR, missing: [] },
    { dishId: main.id, action: ACTIONS.AFTER_MEAL, time: T0, missing: [] },
    { dishId: main.id, action: ACTIONS.COOK_ANYWAY, time: T0 - 5 * HOUR, missing: ['y'] },
  ];
  const meals = recentMeals(events, state.dishes);
  assert.deepEqual(
    meals.map((m) => [m.main.id, m.side?.id ?? null, m.event.time]),
    [
      [other.id, null, T0 - HOUR],
      [main.id, side.id, T0 - 3 * HOUR],
      [main.id, null, T0 - 5 * HOUR],
    ],
  );
});

test('recentMeals: sorted by time even when the log is out of order (an import), and capped', () => {
  const { state, main } = setup();
  const events = Array.from({ length: 30 }, (_, i) => ({ dishId: main.id, action: ACTIONS.COOK, time: T0 - ((i * 7) % 30) * HOUR, missing: [] }));
  const meals = recentMeals(events, state.dishes);
  assert.equal(meals.length, HISTORY_MAX);
  assert.equal(meals[0].event.time, T0);
  for (let i = 1; i < meals.length; i++) assert.ok(meals[i - 1].event.time >= meals[i].event.time);
  assert.equal(recentMeals(events, state.dishes, 3).length, 3);
});

test('recentMeals: a deleted dish is left out, a deleted side just drops; the log is not changed', () => {
  const { state, main, side, other } = setup();
  const events = [
    { dishId: main.id, action: ACTIONS.COOK, time: T0 - HOUR, missing: [], sideId: side.id },
    { dishId: other.id, action: ACTIONS.COOK, time: T0, missing: [] },
  ];
  const copy = structuredClone(events);
  const dishes = state.dishes.filter((d) => d.id !== other.id && d.id !== side.id);
  const meals = recentMeals(events, dishes);
  assert.deepEqual(meals.map((m) => [m.main.id, m.side]), [[main.id, null]]);
  assert.deepEqual(events, copy);
  assert.deepEqual(recentMeals([], state.dishes), []);
});

test('recentMeals: a side that is the main itself (an odd import) is no side', () => {
  const { state, main } = setup();
  const meals = recentMeals([{ dishId: main.id, action: ACTIONS.COOK, time: T0, missing: [], sideId: main.id }], state.dishes);
  assert.equal(meals[0].side, null);
});
