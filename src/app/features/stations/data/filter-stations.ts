import { type Station, totalBikes } from "./station";

export const AVAILABILITIES = ["all", "bikes", "docks"] as const;

export type Availability = (typeof AVAILABILITIES)[number];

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
      return totalBikes(station) > 0;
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
