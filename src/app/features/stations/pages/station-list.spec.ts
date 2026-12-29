import { ComponentFixture, TestBed } from "@angular/core/testing";
import { StationList } from "./station-list";

describe("StationList", () => {
  let fixture: ComponentFixture<StationList>;
  let page: HTMLElement;

  const cards = () => page.querySelectorAll("app-station-card");
  const button = (label: string) =>
    Array.from(page.querySelectorAll("button")).find((el) => el.textContent?.trim() === label)!;

  async function search(text: string): Promise<void> {
    const field = page.querySelector("input")!;
    field.value = text;
    field.dispatchEvent(new Event("input"));
    await fixture.whenStable();
  }

  beforeEach(async () => {
    fixture = TestBed.createComponent(StationList);
    page = fixture.nativeElement;
    await fixture.whenStable();
  });

  it("filters the list while the user types", async () => {
    await search("bastille");
    expect(cards().length).toBe(1);
    expect(cards()[0].textContent).toContain("Bastille - Roquette");
  });

  it("filters the list by availability", async () => {
    button("Avec vélos").click();
    await fixture.whenStable();
    expect(cards().length).toBe(4);
    expect(button("Avec vélos").getAttribute("aria-pressed")).toBe("true");
    expect(button("Toutes").getAttribute("aria-pressed")).toBe("false");
  });

  it("offers to reset when nothing matches", async () => {
    await search("zzz");
    expect(cards().length).toBe(0);
    expect(page.textContent).toContain("Aucune station trouvée");

    button("Voir toutes les stations").click();
    await fixture.whenStable();
    expect(cards().length).toBe(5);
    expect(page.querySelector("input")!.value).toBe("");
  });
});
