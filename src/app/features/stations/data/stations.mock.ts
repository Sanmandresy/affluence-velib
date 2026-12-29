import type { Station } from "./station";

export const STATIONS: Station[] = [
  {
    id: "1",
    name: "Bastille - Roquette",
    mechanicalBikes: 8,
    electricBikes: 4,
    docks: 19,
    capacity: 32,
    location: { latitude: 48.853, longitude: 2.37 },
  },
  {
    id: "2",
    name: "Canal Saint-Martin",
    mechanicalBikes: 3,
    electricBikes: 2,
    docks: 22,
    capacity: 27,
    location: { latitude: 48.872, longitude: 2.365 },
  },
  {
    id: "3",
    name: "Gare de Lyon",
    mechanicalBikes: 0,
    electricBikes: 0,
    docks: 41,
    capacity: 41,
    location: { latitude: 48.844, longitude: 2.373 },
  },
  {
    id: "4",
    name: "Place d'Italie",
    mechanicalBikes: 1,
    electricBikes: 0,
    docks: 34,
    capacity: 35,
    location: { latitude: 48.831, longitude: 2.356 },
  },
  {
    id: "5",
    name: "République",
    mechanicalBikes: 14,
    electricBikes: 8,
    docks: 0,
    capacity: 22,
    location: { latitude: 48.867, longitude: 2.364 },
  },
];
