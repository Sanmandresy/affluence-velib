import type { Station } from "./station";

export type Availability = "all" | "bikes" | "docks";

export function filterStations(
  stations: Station[],
  query: string,
  availability: Availability,
): Station[] {
  const search = normalize(query);

  return stations.filter(
    (station) => normalize(station.name).includes(search) && isAvailable(station, availability),
  );
}

function isAvailable(station: Station, availability: Availability): boolean {
  switch (availability) {
    case "all":
      return true;
    case "bikes":
      return station.mechanicalBikes + station.electricBikes > 0;
    case "docks":
      return station.docks > 0;
  }
}

function normalize(text: string): string {
  return text
    .trim()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
}
