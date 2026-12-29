import { HttpErrorResponse, httpResource } from "@angular/common/http";
import { computed, effect, Injectable, signal } from "@angular/core";
import type { Station } from "./station";

export const STATIONS_URL =
  "https://opendata.paris.fr/api/explore/v2.1/catalog/datasets/velib-disponibilite-en-temps-reel/exports/json";

export const REFRESH_DELAY = 60_000;

export interface StationRecord {
  stationcode: string;
  name: string;
  is_installed: "OUI" | "NON";
  is_renting: "OUI" | "NON";
  mechanical: number;
  ebike: number;
  numdocksavailable: number;
  capacity: number;
  coordonnees_geo: { lat: number; lon: number } | null;
}

@Injectable({ providedIn: "root" })
export class StationsApi {
  private readonly resource = httpResource(() => ({ url: STATIONS_URL, timeout: 15_000 }), {
    parse: (records) => ({
      stations: toStations(records as StationRecord[]),
      loadedAt: new Date(),
    }),
  });
  private readonly snapshot = computed(() =>
    this.resource.hasValue() ? this.resource.value() : undefined,
  );

  readonly stations = computed(() => this.snapshot()?.stations);
  readonly loadedAt = computed(() => this.snapshot()?.loadedAt);
  readonly isLoading = this.resource.isLoading;
  readonly isQuotaExceeded = computed(() => {
    const error = this.resource.error();
    return error instanceof HttpErrorResponse && error.status === 429;
  });

  readonly isUpToDate = signal(false);

  constructor() {
    effect((onCleanup) => {
      this.isUpToDate.set(this.loadedAt() !== undefined);
      const timer = setTimeout(() => this.isUpToDate.set(false), REFRESH_DELAY);
      onCleanup(() => clearTimeout(timer));
    });
  }

  refresh(): void {
    if (!this.isUpToDate()) {
      this.resource.reload();
    }
  }
}

function toStations(records: StationRecord[]): Station[] {
  return records
    .filter((record) => record.is_installed === "OUI" && record.is_renting === "OUI")
    .map(toStation)
    .sort((a, b) => a.name.localeCompare(b.name, "fr"));
}

function toStation(record: StationRecord): Station {
  const location = record.coordonnees_geo;

  return {
    id: record.stationcode,
    name: record.name,
    mechanicalBikes: record.mechanical,
    electricBikes: record.ebike,
    docks: record.numdocksavailable,
    capacity: record.capacity,
    location: location ? { latitude: location.lat, longitude: location.lon } : undefined,
  };
}
