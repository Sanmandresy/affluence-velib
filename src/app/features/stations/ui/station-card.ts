import { Component, computed, input } from "@angular/core";
import type { Station } from "../data/station";
import { OccupancyBar } from "./occupancy-bar";

@Component({
  imports: [OccupancyBar],
  selector: "app-station-card",
  templateUrl: "./station-card.html",
})
export class StationCard {
  readonly station = input.required<Station>();

  protected readonly bikes = computed(
    () => this.station().mechanicalBikes + this.station().electricBikes,
  );
}
