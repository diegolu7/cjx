import assert from "node:assert/strict";
import { test } from "node:test";
import { shouldShowSeasonFarewell } from "../src/lib/season-farewell.ts";

const lastMatch = { date: "2026-12-19", status: "finished" };
const opening = new Date("2026-12-20T03:00:00Z");
const snapshot = { source: "espn", updatedAt: opening.toISOString(), matches: [lastMatch] };

test("el saludo se habilita durante la ventana de fin de año argentina", () => {
  assert.equal(shouldShowSeasonFarewell(snapshot, new Date(opening.getTime() - 1)), false);
  assert.equal(shouldShowSeasonFarewell(snapshot, opening), true);
  assert.equal(shouldShowSeasonFarewell(snapshot, new Date("2027-01-01T02:59:59Z")), true);
  assert.equal(shouldShowSeasonFarewell(snapshot, new Date("2027-01-01T03:00:00Z")), false);
});

test("los partidos pendientes de cualquier año tienen prioridad sobre el saludo", () => {
  for (const status of ["next", "scheduled", "live"]) {
    const matches = [lastMatch, { date: "2027-01-24", status }];
    assert.equal(shouldShowSeasonFarewell({ ...snapshot, matches }, opening), false);
  }
});

test("un snapshot vacío, viejo o de prueba no confirma el cierre", () => {
  for (const patch of [
    { matches: [] },
    { matches: [{ ...lastMatch, date: "2026-12-02" }] },
    { updatedAt: "2026-12-19T23:30:00-03:00" },
    { source: "demo" },
  ]) {
    assert.equal(shouldShowSeasonFarewell({ ...snapshot, ...patch }, opening), false);
  }
});
