import { describe, it, expect } from "vitest";
import { createFakeServer, textOf } from "./helpers/fake-server.js";

import { registerExportTools } from "../src/tools/export.js";

describe("reactome_export_overview", () => {
  const fake = createFakeServer();
  registerExportTools(fake.server);

  it("links the species' Voronoi overview, not the retired fireworks exporter", async () => {
    const text = textOf(await fake.invoke("reactome_export_overview", { species: "Homo sapiens" }));
    expect(text).toMatch(/\/exporter\/voronoi\/Homo_sapiens\.svg$/m);
    expect(text).not.toMatch(/fireworks/i);
  });

  it("does not offer a GIF, which the overview is not drawn as", () => {
    expect(() => fake.invoke("reactome_export_overview", { format: "gif" })).toThrow(/svg/);
  });

  it("no longer registers the old tool name", () => {
    expect(() => fake.invoke("reactome_export_fireworks")).toThrow();
  });
});
