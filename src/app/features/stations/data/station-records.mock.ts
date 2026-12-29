import { STATIONS } from "./stations.mock";
import type { StationRecord } from "./stations-api";

export const STATION_RECORDS: StationRecord[] = STATIONS.map((station) => ({
  stationcode: station.id,
  name: station.name,
  is_installed: "OUI",
  is_renting: "OUI",
  mechanical: station.mechanicalBikes,
  ebike: station.electricBikes,
  numdocksavailable: station.docks,
  capacity: station.capacity,
  coordonnees_geo: station.location
    ? { lat: station.location.latitude, lon: station.location.longitude }
    : null,
}));
