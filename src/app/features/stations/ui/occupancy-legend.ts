import { Component } from "@angular/core";

@Component({
  selector: "app-occupancy-legend",
  template: `
    <ul class="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
      <li class="flex items-center gap-1.5">
        <span class="h-1.5 w-3 bg-ink"></span>
        Mécaniques
      </li>
      <li class="flex items-center gap-1.5">
        <span class="h-1.5 w-3 bg-electric"></span>
        Électriques
      </li>
      <li class="flex items-center gap-1.5">
        <span class="h-1.5 w-3 bg-dock"></span>
        Places libres
      </li>
    </ul>
  `,
})
export class OccupancyLegend {}
