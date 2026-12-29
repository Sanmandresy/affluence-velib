import { HttpTestingController, provideHttpClientTesting } from "@angular/common/http/testing";
import { type ComponentFixture, TestBed } from "@angular/core/testing";
import { provideRouter, Router } from "@angular/router";
import { RouterTestingHarness } from "@angular/router/testing";
import { STATION_RECORDS } from "../data/station-records.mock";
import { STATIONS_URL, StationsApi, type StationRecord } from "../data/stations-api";
import { StationList } from "./station-list";

describe("StationList", () => {
  let fixture: ComponentFixture<StationList>;
  let page: HTMLElement;

  const cards = () => page.querySelectorAll("app-station-card");
  const button = (label: string) =>
    Array.from(page.querySelectorAll("button")).find((el) => el.textContent?.trim() === label)!;
  const request = () => TestBed.inject(HttpTestingController).expectOne(STATIONS_URL);

  async function respond(records: StationRecord[]): Promise<void> {
    request().flush(records);
    await fixture.whenStable();
  }

  async function fail(status: number): Promise<void> {
    request().flush("", { status, statusText: "Error" });
    await fixture.whenStable();
  }

  function click(label: string): void {
    button(label).click();
    fixture.detectChanges();
  }

  function search(text: string): void {
    const field = page.querySelector("input")!;
    field.value = text;
    field.dispatchEvent(new Event("input"));
    fixture.detectChanges();
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClientTesting(),
        provideRouter([{ path: "", component: StationList }]),
      ],
    });
    fixture = TestBed.createComponent(StationList);
    page = fixture.nativeElement;
    fixture.detectChanges();
  });

  it("shows a placeholder, then the stations", async () => {
    expect(page.querySelector("app-station-list-skeleton")).not.toBeNull();

    await respond(STATION_RECORDS);
    expect(page.querySelector("app-station-list-skeleton")).toBeNull();
    expect(cards().length).toBe(5);
  });

  it("offers to retry when the request fails", async () => {
    await fail(503);
    expect(page.querySelector("[role=alert]")?.textContent).toContain("Impossible de charger");

    click("Réessayer");
    await respond(STATION_RECORDS);
    expect(page.querySelector("[role=alert]")).toBeNull();
    expect(cards().length).toBe(5);
  });

  it("explains when the quota is exceeded", async () => {
    await fail(429);
    expect(page.querySelector("[role=alert]")?.textContent).toContain("trop de demandes");
  });

  it("hides the refresh button while the data is recent", async () => {
    await respond(STATION_RECORDS);
    expect(page.textContent).toContain("Mis à jour à");
    expect(button("Actualiser")).toBeUndefined();
  });

  it("keeps the list on screen while it refreshes", async () => {
    await respond(STATION_RECORDS);
    TestBed.inject(StationsApi).isUpToDate.set(false);
    fixture.detectChanges();

    click("Actualiser");
    expect(page.textContent).toContain("Actualisation…");
    expect(cards().length).toBe(5);

    await respond(STATION_RECORDS.slice(0, 2));
    expect(cards().length).toBe(2);
  });

  it("shows long lists 30 stations at a time", async () => {
    await respond(
      Array.from({ length: 70 }, (_, i) => ({ ...STATION_RECORDS[0], stationcode: `${i}` })),
    );
    expect(cards().length).toBe(30);

    click("Afficher plus");
    expect(cards().length).toBe(60);

    search("bastille");
    expect(cards().length).toBe(30);
  });

  it("filters the list while the user types", async () => {
    await respond(STATION_RECORDS);
    search("bastille");
    expect(cards().length).toBe(1);
    expect(cards()[0].textContent).toContain("Bastille - Roquette");
  });

  it("filters the list by availability", async () => {
    await respond(STATION_RECORDS);
    click("Avec vélos");
    expect(cards().length).toBe(4);
    expect(button("Avec vélos").getAttribute("aria-pressed")).toBe("true");
    expect(button("Toutes").getAttribute("aria-pressed")).toBe("false");
  });

  it("offers to reset when nothing matches", async () => {
    await respond(STATION_RECORDS);
    search("zzz");
    expect(cards().length).toBe(0);
    expect(page.textContent).toContain("Aucune station trouvée");

    click("Voir toutes les stations");
    expect(cards().length).toBe(5);
    expect(page.querySelector("input")!.value).toBe("");
  });

  it("writes the search and the filter in the URL", async () => {
    await respond(STATION_RECORDS);
    search("gare");
    click("Avec places");
    await fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe("/?q=gare&filter=docks");

    search("");
    click("Toutes");
    await fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe("/");
  });
});

describe("StationList URL", () => {
  it("reads the search and the filter from the URL", async () => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClientTesting(),
        provideRouter([{ path: "", component: StationList }]),
      ],
    });
    const harness = await RouterTestingHarness.create("/?q=repu&filter=bikes");
    TestBed.inject(HttpTestingController).expectOne(STATIONS_URL).flush(STATION_RECORDS);
    await harness.fixture.whenStable();

    const page = harness.routeNativeElement!;
    expect(page.querySelector("input")!.value).toBe("repu");
    expect(page.querySelector("[aria-pressed=true]")?.textContent).toContain("Avec vélos");
    expect(page.querySelectorAll("app-station-card").length).toBe(1);
  });
});
