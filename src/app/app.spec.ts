import { provideHttpClientTesting } from "@angular/common/http/testing";
import { TestBed } from "@angular/core/testing";
import { provideRouter } from "@angular/router";
import { RouterTestingHarness } from "@angular/router/testing";
import { App } from "./app";
import { routes } from "./app.routes";
import { StationList } from "./features/stations/pages/station-list";

describe("App", () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes), provideHttpClientTesting()],
    });
  });

  it("credits the data source", () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.nativeElement.querySelector("footer").textContent).toContain("Paris Data");
  });

  it("opens the station list on the home page", async () => {
    const harness = await RouterTestingHarness.create();
    expect(await harness.navigateByUrl("/")).toBeInstanceOf(StationList);
  });
});
