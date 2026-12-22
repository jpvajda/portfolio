import { describe, it, expect, vi, afterEach } from "vitest";
import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import ScrollManager from "../../src/components/ScrollManager";

const renderAt = (path) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <div id="skills" />
      <ScrollManager />
    </MemoryRouter>
  );

describe("ScrollManager", () => {
  afterEach(() => vi.restoreAllMocks());

  it("should scroll to the top on a new page", () => {
    const scrollTo = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    renderAt("/skills/go");
    expect(scrollTo).toHaveBeenCalledWith(0, 0);
  });

  it("should scroll to the hash target when present", () => {
    const scrollIntoView = vi.fn();
    Element.prototype.scrollIntoView = scrollIntoView;
    const scrollTo = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    renderAt("/#skills");
    expect(scrollIntoView).toHaveBeenCalled();
    expect(scrollTo).not.toHaveBeenCalled();
  });
});
