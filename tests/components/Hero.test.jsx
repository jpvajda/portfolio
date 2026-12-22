import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Hero from "../../src/components/Hero";

describe("Hero", () => {
  it("renders hero section with name", () => {
    render(<Hero />);
    expect(screen.getByText("John P. Vajda")).toBeInTheDocument();
  });

  it("renders role/title text", () => {
    render(<Hero />);
    expect(
      screen.getByText(
        /^Product Led Growth • Product Leader • Developer Experience$/
      )
    ).toBeInTheDocument();
  });

  it("renders bio text", () => {
    render(<Hero />);
    expect(screen.getByText(/I'm a 0→1 builder with 14 years/)).toBeInTheDocument();
  });

  it("has proper aria-labelledby attribute", () => {
    render(<Hero />);
    const section = screen.getByRole("region", { name: /John P. Vajda/i });
    expect(section).toBeInTheDocument();
  });

  it("renders contact button", () => {
    render(<Hero />);
    expect(
      screen.getByRole("button", { name: /contact/i })
    ).toBeInTheDocument();
  });

  it("renders the profile portrait with alt text and dimensions", () => {
    render(<Hero />);
    const img = screen.getByRole("img", { name: "Portrait of John P. Vajda" });
    expect(img).toHaveAttribute("width", "320");
    expect(img).toHaveAttribute("height", "320");
    expect(img.getAttribute("srcset")).toMatch(/320w.*640w/);
  });
});
