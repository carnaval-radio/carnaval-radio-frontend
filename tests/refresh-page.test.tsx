// @vitest-environment jsdom

import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import RefreshPage from "@/app/refresh/result/page";

vi.mock("@/app/fonts/font", () => ({ Indie: { className: "test-font" } }));

describe("refresh result page", () => {
  it("shows success after a refresh", async () => {
    render(await RefreshPage({ searchParams: Promise.resolve({ status: "success" }) }));
    expect(screen.getByRole("heading")).toHaveTextContent("Gelukt");
  });

  it("shows access denied for other results", async () => {
    render(await RefreshPage({ searchParams: Promise.resolve({ status: "denied" }) }));
    expect(screen.getByRole("heading")).toHaveTextContent("Niet toegestaan");
  });
});
