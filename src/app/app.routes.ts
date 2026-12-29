import type { Routes } from "@angular/router";
import { StationDetail } from "./features/stations/pages/station-detail";
import { StationList } from "./features/stations/pages/station-list";

export const routes: Routes = [
  { path: "", component: StationList, title: "Affluence Vélib" },
  { path: "stations/:id", component: StationDetail, title: "Station · Affluence Vélib" },
  { path: "**", redirectTo: "" },
];
