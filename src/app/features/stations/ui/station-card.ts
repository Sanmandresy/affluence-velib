import { Component, computed, input } from "@angular/core";
import { RouterLink } from "@angular/router";
import { type Station, totalBikes } from "../data/station";
import { OccupancyBar } from "./occupancy-bar";

@Component({
  imports: [OccupancyBar, RouterLink],
  selector: "app-station-card",
  templateUrl: "./station-card.html",
})
export class StationCard {
  readonly station = input.required<Station>();

  protected readonly bikes = computed(() => totalBikes(this.station()));
}
