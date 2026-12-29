import { TestBed } from "@angular/core/testing";
import { provideRouter } from "@angular/router";
import type { Station } from "../data/station";
import { StationCard } from "./station-card";

const station: Station = {
  id: "1",
  name: "Bastille - Roquette",
  mechanicalBikes: 8,
  electricBikes: 4,
  docks: 19,
  capacity: 32,
};

async function render(overrides: Partial<Station> = {}): Promise<HTMLElement> {
  const fixture = TestBed.createComponent(StationCard);
  fixture.componentRef.setInput("station", { ...station, ...overrides });
  await fixture.whenStable();
  return fixture.nativeElement;
}

describe("StationCard", () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
  });

  it("links to the detail page", async () => {
    const card = await render();
    expect(card.querySelector("a")?.getAttribute("href")).toBe("/stations/1");
  });

  it("adds up mechanical and electric bikes", async () => {
    const card = await render();
    expect(card.textContent).toContain("Bastille - Roquette");
    expect(card.textContent).toMatch(/12\s+vélos/);
    expect(card.textContent).toMatch(/19\s+places/);
  });

  it("uses the singular for one bike", async () => {
    const card = await render({ mechanicalBikes: 1, electricBikes: 0 });
    expect(card.textContent).toMatch(/1\s+vélo(?!s)/);
  });

  it("says when there is no bike", async () => {
    const card = await render({ mechanicalBikes: 0, electricBikes: 0 });
    expect(card.textContent).toContain("Aucun vélo");
  });

  it("says when there is no free dock", async () => {
    const card = await render({ docks: 0 });
    expect(card.textContent).toContain("Aucune place");
  });
});
