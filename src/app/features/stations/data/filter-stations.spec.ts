import { filterStations } from "./filter-stations";
import { STATIONS } from "./stations.mock";

const names = (...args: Parameters<typeof filterStations>) =>
  filterStations(...args).map((station) => station.name);

describe("filterStations", () => {
  it("returns every station by default", () => {
    expect(filterStations(STATIONS, "", "all")).toEqual(STATIONS);
  });

  it("ignores case, accents and surrounding spaces", () => {
    expect(names(STATIONS, "  REPUBLIQUE ", "all")).toEqual(["République"]);
  });

  it("keeps only stations with bikes", () => {
    expect(names(STATIONS, "", "bikes")).not.toContain("Gare de Lyon");
  });

  it("keeps only stations with free docks", () => {
    expect(names(STATIONS, "", "docks")).not.toContain("République");
  });

  it("combines the search and the filter", () => {
    expect(names(STATIONS, "gare", "bikes")).toEqual([]);
  });
});
