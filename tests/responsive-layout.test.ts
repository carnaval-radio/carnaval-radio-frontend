import { describe, expect, it } from "vitest";
import postcss from "postcss";
import tailwind from "@tailwindcss/postcss";
import path from "node:path";

describe("wide-screen card layout", () => {
  it("generates each wider grid after the preceding grid so it can override it", async () => {
    const result = await postcss([tailwind()]).process(
      '@import "tailwindcss"; @source "./components/Post/PostCard.tsx";',
      { from: path.join(process.cwd(), "responsive-layout-test.css") },
    );
    const desktopGrid = result.css.indexOf(".lg\\:grid-cols-3");
    const wideGrid = result.css.indexOf(".min-\\[120rem\\]\\:grid-cols-4");
    const ultraWideGrid = result.css.indexOf(".min-\\[160rem\\]\\:grid-cols-5");

    expect(desktopGrid).toBeGreaterThanOrEqual(0);
    expect(wideGrid).toBeGreaterThan(desktopGrid);
    expect(ultraWideGrid).toBeGreaterThan(wideGrid);
  });
});
