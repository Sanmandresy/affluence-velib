import { DatePipe } from "@angular/common";
import { Component, computed, inject, input } from "@angular/core";
import { RouterLink } from "@angular/router";
import { totalBikes } from "../data/station";
import { StationsApi } from "../data/stations-api";
import { LoadError } from "../ui/load-error";
import { OccupancyBar } from "../ui/occupancy-bar";

@Component({
  imports: [DatePipe, LoadError, OccupancyBar, RouterLink],
  selector: "app-station-detail",
  templateUrl: "./station-detail.html",
})
export class StationDetail {
  readonly id = input.required<string>();

  protected readonly api = inject(StationsApi);

  protected readonly station = computed(() =>
    this.api.stations()?.find((station) => station.id === this.id()),
  );

  protected readonly bikes = computed(() => {
    const station = this.station();
    return station ? totalBikes(station) : 0;
  });

  protected readonly mapUrl = computed(() => {
    const location = this.station()?.location;
    if (!location) {
      return undefined;
    }
    const { latitude, longitude } = location;
    return `https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=18/${latitude}/${longitude}`;
  });
}
