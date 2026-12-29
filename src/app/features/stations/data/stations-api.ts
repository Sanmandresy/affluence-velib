import { httpResource } from "@angular/common/http";
import { Injectable } from "@angular/core";
import type { Station } from "./station";

export const STATIONS_URL =
  "https://opendata.paris.fr/api/explore/v2.1/catalog/datasets/velib-disponibilite-en-temps-reel/exports/json";

export interface StationRecord {
  stationcode: string;
  name: string;
  is_installed: "OUI" | "NON";
  is_renting: "OUI" | "NON";
  mechanical: number;
  ebike: number;
  numdocksavailable: number;
}

@Injectable({ providedIn: "root" })
export class StationsApi {
  readonly stations = httpResource(() => ({ url: STATIONS_URL, timeout: 15_000 }), {
    parse: (records) => toStations(records as StationRecord[]),
  });
}

function toStations(records: StationRecord[]): Station[] {
  return records
    .filter((record) => record.is_installed === "OUI" && record.is_renting === "OUI")
    .map((record) => ({
      id: record.stationcode,
      name: record.name,
      mechanicalBikes: record.mechanical,
      electricBikes: record.ebike,
      docks: record.numdocksavailable,
    }))
    .sort((a, b) => a.name.localeCompare(b.name, "fr"));
}
