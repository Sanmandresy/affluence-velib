import { ApplicationRef } from "@angular/core";
import { HttpTestingController, provideHttpClientTesting } from "@angular/common/http/testing";
import { STATIONS } from "./stations.mock";
import { STATION_RECORDS } from "./station-records.mock";
import { TestBed } from "@angular/core/testing";
import { REFRESH_DELAY, STATIONS_URL, StationsApi, type StationRecord } from "./stations-api";

describe("StationsApi", () => {
  let api: StationsApi;
  let http: HttpTestingController;

  async function respond(records: StationRecord[]): Promise<void> {
    TestBed.tick();
    http.expectOne(STATIONS_URL).flush(records);
    await TestBed.inject(ApplicationRef).whenStable();
  }

  beforeEach(() => {
    vi.useFakeTimers({ shouldAdvanceTime: true, toFake: ["setTimeout", "clearTimeout"] });
    TestBed.configureTestingModule({ providers: [provideHttpClientTesting()] });
    api = TestBed.inject(StationsApi);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("converts the records into stations", async () => {
    await respond(STATION_RECORDS);
    expect(api.stations()).toEqual(STATIONS);
  });

  it("accepts a station without coordinates", async () => {
    await respond([{ ...STATION_RECORDS[0], coordonnees_geo: null }]);
    expect(api.stations()?.[0].location).toBeUndefined();
  });

  it("sorts the stations by name", async () => {
    await respond([...STATION_RECORDS].reverse());
    expect(api.stations()).toEqual(STATIONS);
  });

  it("leaves out stations that are closed", async () => {
    const [first, second, ...others] = STATION_RECORDS;
    await respond([{ ...first, is_installed: "NON" }, { ...second, is_renting: "NON" }, ...others]);
    expect(api.stations()?.map((station) => station.id)).toEqual(["3", "4", "5"]);
  });

  it("does not refresh again within a minute", async () => {
    await respond(STATION_RECORDS);
    expect(api.isUpToDate()).toBe(true);

    api.refresh();
    TestBed.tick();
    http.expectNone(STATIONS_URL);

    vi.advanceTimersByTime(REFRESH_DELAY);
    expect(api.isUpToDate()).toBe(false);

    api.refresh();
    await respond(STATION_RECORDS.slice(0, 2));
    expect(api.stations()?.length).toBe(2);
  });

  it("recognizes an exceeded quota", async () => {
    TestBed.tick();
    http.expectOne(STATIONS_URL).flush("", { status: 429, statusText: "Too Many Requests" });
    await TestBed.inject(ApplicationRef).whenStable();
    expect(api.isQuotaExceeded()).toBe(true);
    expect(api.stations()).toBeUndefined();
  });
});
