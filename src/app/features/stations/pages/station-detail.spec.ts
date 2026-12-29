import { HttpTestingController, provideHttpClientTesting } from "@angular/common/http/testing";
import { type ComponentFixture, TestBed } from "@angular/core/testing";
import { provideRouter } from "@angular/router";
import { STATION_RECORDS } from "../data/station-records.mock";
import { STATIONS_URL } from "../data/stations-api";
import { StationDetail } from "./station-detail";

describe("StationDetail", () => {
  let fixture: ComponentFixture<StationDetail>;
  let page: HTMLElement;

  async function open(id: string): Promise<void> {
    fixture.componentRef.setInput("id", id);
    fixture.detectChanges();
    TestBed.inject(HttpTestingController).expectOne(STATIONS_URL).flush(STATION_RECORDS);
    await fixture.whenStable();
  }

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClientTesting(), provideRouter([])] });
    fixture = TestBed.createComponent(StationDetail);
    page = fixture.nativeElement;
  });

  it("shows the station and its availability", async () => {
    await open("1");
    expect(page.querySelector("h1")?.textContent).toContain("Bastille - Roquette");
    expect(page.textContent).toMatch(/12\s+vélos disponibles/);
    expect(page.textContent).toMatch(/19\s+places libres/);
    expect(Array.from(page.querySelectorAll("dd")).map((el) => el.textContent)).toEqual([
      "8",
      "4",
      "32",
    ]);
  });

  it("links to the station on a map", async () => {
    await open("1");
    expect(page.querySelector("a[target=_blank]")?.getAttribute("href")).toContain(
      "mlat=48.853&mlon=2.37",
    );
  });

  it("says when the station does not exist", async () => {
    await open("999");
    expect(page.querySelector("h1")?.textContent).toContain("Station introuvable");
  });
});
