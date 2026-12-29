import { Component } from "@angular/core";

@Component({
  host: { "aria-label": "Chargement des stations", class: "block", role: "status" },
  selector: "app-station-list-skeleton",
  template: `
    <div class="grid gap-x-10 motion-safe:animate-pulse sm:grid-cols-2 lg:grid-cols-3">
      @for (item of items; track item) {
        <div class="flex flex-col gap-5 border-t border-dock pt-6 pb-7">
          <div class="h-4 w-3/5 bg-dock/60"></div>
          <div class="flex items-end justify-between">
            <div class="h-7 w-24 bg-dock/60"></div>
            <div class="h-3.5 w-16 bg-dock/60"></div>
          </div>
          <div class="h-1.5 bg-dock/60"></div>
        </div>
      }
    </div>
  `,
})
export class StationListSkeleton {
  protected readonly items = [1, 2, 3, 4, 5, 6];
}
