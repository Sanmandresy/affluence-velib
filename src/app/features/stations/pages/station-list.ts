import { Component, computed, signal } from "@angular/core";
import { type Availability, filterStations } from "../data/filter-stations";
import type { Station } from "../data/station";
import { STATIONS } from "../data/stations.mock";
import { AvailabilityFilter } from "../ui/availability-filter";
import { OccupancyLegend } from "../ui/occupancy-legend";
import { StationCard } from "../ui/station-card";
import { StationSearch } from "../ui/station-search";

@Component({
  imports: [AvailabilityFilter, OccupancyLegend, StationCard, StationSearch],
  selector: "app-station-list",
  templateUrl: "./station-list.html",
})
export class StationList {
  protected readonly stations = signal<Station[]>(STATIONS);
  protected readonly query = signal("");
  protected readonly availability = signal<Availability>("all");

  protected readonly visibleStations = computed(() =>
    filterStations(this.stations(), this.query(), this.availability()),
  );

  protected resetFilters(): void {
    this.query.set("");
    this.availability.set("all");
  }
}
