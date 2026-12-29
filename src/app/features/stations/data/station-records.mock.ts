import type { StationRecord } from "./stations-api";
import { STATIONS } from "./stations.mock";

export const STATION_RECORDS: StationRecord[] = STATIONS.map((station) => ({
  stationcode: station.id,
  name: station.name,
  is_installed: "OUI",
  is_renting: "OUI",
  mechanical: station.mechanicalBikes,
  ebike: station.electricBikes,
  numdocksavailable: station.docks,
}));
