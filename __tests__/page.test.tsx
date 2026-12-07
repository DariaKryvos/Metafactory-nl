import { afterEach, expect, test } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { HomeHero } from "@/components/home-hero";

afterEach(() => {
  cleanup();
});

const hero = {
  heroLayout: null,
  heroEyebrow: null,
  heroHeading: "IT-expertise voor mens, business en innovatie.",
  heroSubheading: "Consultancy, talent en eigen software.",
  heroImage: null,
  heroButtons: [
    { _key: "a", label: "Boek een sessie", url: "/contact", style: "Primary" as const },
  ],
};

test("hero renders the heading with the last word highlighted", () => {
  render(<HomeHero {...hero} />);
  const heading = screen.getByRole("heading", { level: 1 });
  expect(heading.textContent).toBe(hero.heroHeading);
  expect(heading.querySelector("span")?.textContent).toBe("innovatie.");
});

test("hero renders the buttons as links", () => {
  render(<HomeHero {...hero} />);
  const link = screen.getByRole("link", { name: /Boek een sessie/ });
  expect(link.getAttribute("href")).toBe("/contact");
});

test("hero renders nothing without a heading", () => {
  const { container } = render(<HomeHero {...hero} heroHeading={null} />);
  expect(container.innerHTML).toBe("");
});
