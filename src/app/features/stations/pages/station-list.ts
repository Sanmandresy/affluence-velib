import { DatePipe } from "@angular/common";
import { Component, computed, effect, inject, linkedSignal, signal } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { AVAILABILITIES, type Availability, filterStations } from "../data/filter-stations";
import { StationsApi } from "../data/stations-api";
import { AvailabilityFilter } from "../ui/availability-filter";
import { LoadError } from "../ui/load-error";
import { OccupancyLegend } from "../ui/occupancy-legend";
import { StationCard } from "../ui/station-card";
import { StationListSkeleton } from "../ui/station-list-skeleton";
import { StationSearch } from "../ui/station-search";

const PAGE_SIZE = 30;

@Component({
  imports: [
    AvailabilityFilter,
    DatePipe,
    LoadError,
    OccupancyLegend,
    StationCard,
    StationListSkeleton,
    StationSearch,
  ],
  selector: "app-station-list",
  templateUrl: "./station-list.html",
})
export class StationList {
  protected readonly api = inject(StationsApi);
  private readonly router = inject(Router);
  private readonly initialParams = inject(ActivatedRoute).snapshot.queryParamMap;

  protected readonly query = signal(this.initialParams.get("q") ?? "");
  protected readonly availability = signal(toAvailability(this.initialParams.get("filter")));

  protected readonly matchingStations = computed(() =>
    filterStations(this.api.stations() ?? [], this.query(), this.availability()),
  );

  protected readonly limit = linkedSignal({
    source: () => [this.query(), this.availability()],
    computation: () => PAGE_SIZE,
  });

  protected readonly visibleStations = computed(() =>
    this.matchingStations().slice(0, this.limit()),
  );

  constructor() {
    effect(() => {
      const availability = this.availability();
      const url = this.router.createUrlTree([], {
        queryParams: {
          q: this.query() || null,
          filter: availability === "all" ? null : availability,
        },
      });

      if (url.toString() !== this.router.url) {
        this.router.navigateByUrl(url, { replaceUrl: true, scroll: "manual" });
      }
    });
  }

  protected showMore(): void {
    this.limit.update((limit) => limit + PAGE_SIZE);
  }

  protected resetFilters(): void {
    this.query.set("");
    this.availability.set("all");
  }
}

function toAvailability(param: string | null): Availability {
  return AVAILABILITIES.find((availability) => availability === param) ?? "all";
}
