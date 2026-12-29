import { HttpTestingController, provideHttpClientTesting } from "@angular/common/http/testing";
import { ApplicationRef } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { STATION_RECORDS } from "./station-records.mock";
import { STATIONS_URL, StationsApi, type StationRecord } from "./stations-api";
import { STATIONS } from "./stations.mock";

async function load(records: StationRecord[]) {
  TestBed.configureTestingModule({ providers: [provideHttpClientTesting()] });
  const { stations } = TestBed.inject(StationsApi);
  TestBed.tick();
  TestBed.inject(HttpTestingController).expectOne(STATIONS_URL).flush(records);
  await TestBed.inject(ApplicationRef).whenStable();
  return stations.value();
}

describe("StationsApi", () => {
  it("converts the records into stations", async () => {
    expect(await load(STATION_RECORDS)).toEqual(STATIONS);
  });

  it("sorts the stations by name", async () => {
    expect(await load([...STATION_RECORDS].reverse())).toEqual(STATIONS);
  });

  it("leaves out stations that are closed", async () => {
    const [first, second, ...others] = STATION_RECORDS;
    const stations = await load([
      { ...first, is_installed: "NON" },
      { ...second, is_renting: "NON" },
      ...others,
    ]);
    expect(stations?.map((station) => station.id)).toEqual(["3", "4", "5"]);
  });
});
