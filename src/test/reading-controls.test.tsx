import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { ReadingControls } from "@/components/ReadingControls";

beforeEach(() => localStorage.clear());
afterEach(() => {
  cleanup();
  document.documentElement.classList.remove("high-contrast");
  document.documentElement.style.fontSize = "";
});

describe("Reading preferences", () => {
  it("increases and decreases text size with bounded selections", () => {
    render(<ReadingControls />);
    const increase = screen.getByRole("button", { name: "Increase text size" });
    const decrease = screen.getByRole("button", { name: "Decrease text size" });
    expect(decrease).toBeDisabled();
    fireEvent.click(increase);
    expect(screen.getByLabelText("Current text size").textContent).toBe("112.5%");
    fireEvent.click(increase);
    expect(screen.getByLabelText("Current text size").textContent).toBe("125%");
    expect(increase).toBeDisabled();
    fireEvent.click(decrease);
    expect(screen.getByLabelText("Current text size").textContent).toBe("112.5%");
  });

  it("retains the chosen contrast and text size across visits", () => {
    const view = render(<ReadingControls />);
    fireEvent.click(screen.getByRole("button", { name: "Increase text size" }));
    fireEvent.click(screen.getByRole("button", { name: "High contrast" }));
    view.unmount();
    render(<ReadingControls />);
    expect(screen.getByLabelText("Current text size").textContent).toBe("112.5%");
    expect(screen.getByRole("button", { name: "High contrast" })).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(screen.getByRole("button", { name: "High contrast" }));
    expect(screen.getByRole("button", { name: "High contrast" })).toHaveAttribute("aria-pressed", "false");
  });
});