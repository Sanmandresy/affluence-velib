export interface Station {
  id: string;
  name: string;
  mechanicalBikes: number;
  electricBikes: number;
  docks: number;
  capacity: number;
  location?: { latitude: number; longitude: number };
}

export function totalBikes(station: Station): number {
  return station.mechanicalBikes + station.electricBikes;
}
