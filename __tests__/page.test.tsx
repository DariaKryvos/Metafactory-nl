import { afterEach, expect, test } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import Page from "../app/(site)/page";

afterEach(() => {
  cleanup();
});

test("home page renders the main heading", () => {
  render(<Page />);
  expect(screen.getByRole("heading", { level: 1 })).toBeDefined();
});

test("home page links to the Next.js documentation", () => {
  render(<Page />);
  const link = screen.getByRole("link", { name: "Documentation" });
  expect(link.getAttribute("href")).toContain("nextjs.org/docs");
});
