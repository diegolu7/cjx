interface SeasonSnapshot {
  source: string;
  updatedAt: string;
  matches: readonly { date: string; status: string }[];
}

// La última final posible de 2026 es el Trofeo de Campeones del 19 de diciembre.
// La ventana usa hora argentina y termina cuando «el año que viene» deja de aplicar.
const startsAt = Date.parse("2026-12-20T00:00:00-03:00");
const endsAt = Date.parse("2027-01-01T00:00:00-03:00");

export function shouldShowSeasonFarewell(snapshot: SeasonSnapshot, now: Date): boolean {
  const time = now.getTime();

  return (
    time >= startsAt &&
    time < endsAt &&
    snapshot.source === "espn" &&
    Date.parse(snapshot.updatedAt) >= startsAt &&
    snapshot.matches.every((match) => match.status === "finished") &&
    snapshot.matches.some((match) => match.date >= "2026-12-06" && match.date < "2027-01-01")
  );
}
