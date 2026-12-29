import { Component, computed, input } from "@angular/core";
import type { Station } from "../data/station";

@Component({
  host: { "aria-hidden": "true", class: "flex h-1.5 bg-dock" },
  selector: "app-occupancy-bar",
  template: `
    <span class="bg-ink" [style.width.%]="mechanicalShare()"></span>
    <span class="bg-electric" [style.width.%]="electricShare()"></span>
  `,
})
export class OccupancyBar {
  readonly station = input.required<Station>();

  protected readonly mechanicalShare = computed(() => this.share(this.station().mechanicalBikes));
  protected readonly electricShare = computed(() => this.share(this.station().electricBikes));

  private share(count: number): number {
    const { mechanicalBikes, electricBikes, docks } = this.station();
    const total = mechanicalBikes + electricBikes + docks;
    return total === 0 ? 0 : (count / total) * 100;
  }
}
