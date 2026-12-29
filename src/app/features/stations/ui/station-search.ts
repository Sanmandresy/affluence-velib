import { Component, model } from "@angular/core";

@Component({
  selector: "app-station-search",
  template: `
    <label class="text-sm text-muted" for="station-search">Rechercher une station</label>
    <input
      #field
      autocomplete="off"
      class="h-12 w-full border-b-2 border-ink text-xl placeholder:text-muted"
      id="station-search"
      placeholder="Nom de la station"
      type="search"
      [value]="query()"
      (input)="query.set(field.value)"
    />
  `,
})
export class StationSearch {
  readonly query = model.required<string>();
}
