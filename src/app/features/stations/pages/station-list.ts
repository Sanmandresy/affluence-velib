import { Component, computed, inject, linkedSignal, signal } from "@angular/core";
import { type Availability, filterStations } from "../data/filter-stations";
import { StationsApi } from "../data/stations-api";
import { AvailabilityFilter } from "../ui/availability-filter";
import { OccupancyLegend } from "../ui/occupancy-legend";
import { StationCard } from "../ui/station-card";
import { StationListSkeleton } from "../ui/station-list-skeleton";
import { StationSearch } from "../ui/station-search";

const PAGE_SIZE = 30;

@Component({
  imports: [AvailabilityFilter, OccupancyLegend, StationCard, StationListSkeleton, StationSearch],
  selector: "app-station-list",
  templateUrl: "./station-list.html",
})
export class StationList {
  protected readonly stations = inject(StationsApi).stations;
  protected readonly query = signal("");
  protected readonly availability = signal<Availability>("all");

  protected readonly matchingStations = computed(() =>
    this.stations.hasValue()
      ? filterStations(this.stations.value(), this.query(), this.availability())
      : [],
  );

  protected readonly limit = linkedSignal({
    source: () => [this.query(), this.availability()],
    computation: () => PAGE_SIZE,
  });

  protected readonly visibleStations = computed(() =>
    this.matchingStations().slice(0, this.limit()),
  );

  protected showMore(): void {
    this.limit.update((limit) => limit + PAGE_SIZE);
  }

  protected resetFilters(): void {
    this.query.set("");
    this.availability.set("all");
  }
}
