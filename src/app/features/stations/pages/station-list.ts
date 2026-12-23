import { Component, signal } from "@angular/core";
import { Station } from "../data/station";
import { STATIONS } from "../data/stations.mock";
import { StationCard } from "../ui/station-card";

@Component({
  imports: [StationCard],
  selector: "app-station-list",
  templateUrl: "./station-list.html",
})
export class StationList {
  protected readonly stations = signal<Station[]>(STATIONS);
}
