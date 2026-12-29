import { Component, model } from "@angular/core";
import type { Availability } from "../data/filter-stations";

@Component({
  host: { "aria-label": "Filtrer les stations", class: "flex gap-2", role: "group" },
  selector: "app-availability-filter",
  template: `
    @for (option of options; track option.value) {
      <button
        class="min-h-11 cursor-pointer rounded-sm border border-muted px-4 text-[0.9375rem] font-medium whitespace-nowrap aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white"
        type="button"
        [attr.aria-pressed]="option.value === availability()"
        (click)="availability.set(option.value)"
      >
        {{ option.label }}
      </button>
    }
  `,
})
export class AvailabilityFilter {
  readonly availability = model.required<Availability>();

  protected readonly options: { label: string; value: Availability }[] = [
    { label: "Toutes", value: "all" },
    { label: "Avec vélos", value: "bikes" },
    { label: "Avec places", value: "docks" },
  ];
}
