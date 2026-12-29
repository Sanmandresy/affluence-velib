import { Component, input, output } from "@angular/core";

@Component({
  host: {
    class: "flex flex-col items-start gap-3 border-t border-alert py-8",
    role: "alert",
  },
  selector: "app-load-error",
  template: `
    <h2 class="text-2xl leading-tight font-semibold">Impossible de charger les stations</h2>
    <p class="text-muted">
      @if (quotaExceeded()) {
        Le service Vélib a reçu trop de demandes. Réessayez plus tard.
      } @else {
        Le service Vélib ne répond pas. Vérifiez votre connexion, puis réessayez.
      }
    </p>
    <button
      class="mt-3 min-h-12 cursor-pointer rounded-sm bg-ink px-5 font-medium text-white"
      type="button"
      (click)="retry.emit()"
    >
      Réessayer
    </button>
  `,
})
export class LoadError {
  readonly quotaExceeded = input.required<boolean>();
  readonly retry = output();
}
