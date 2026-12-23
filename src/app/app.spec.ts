import { TestBed } from "@angular/core/testing";
import { provideRouter } from "@angular/router";
import { RouterTestingHarness } from "@angular/router/testing";
import { App } from "./app";
import { routes } from "./app.routes";

describe("App", () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
  });

  it("renders the app name", async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector("header").textContent).toContain("Affluence Vélib");
  });

  it("shows the station list on the home page", async () => {
    const harness = await RouterTestingHarness.create("/");
    expect(harness.routeNativeElement?.querySelectorAll("app-station-card").length).toBe(5);
  });
});
