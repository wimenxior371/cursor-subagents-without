import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { TripPlanner } from "@/components/TripPlanner";
import { STORAGE_KEY } from "@/lib/types";

describe("TripPlanner", () => {
  it("disables generation until all required fields are selected", () => {
    render(<TripPlanner />);

    const generateButton = screen.getByRole("button", {
      name: /generate itinerary/i,
    });
    expect(generateButton).toBeDisabled();
  });

  it("displays the expected title and stops after generating", async () => {
    const user = userEvent.setup();
    render(<TripPlanner />);

    await user.click(screen.getByText("Ubud"));
    await user.click(screen.getByText("Relaxed"));
    await user.click(screen.getByText("Full day"));
    await user.click(
      screen.getByRole("button", { name: /generate itinerary/i })
    );

    expect(screen.getByText("Slow Ubud Day")).toBeInTheDocument();
    expect(
      screen.getByText("Tegallalang Rice Terrace Walk")
    ).toBeInTheDocument();
    expect(screen.getByText(/Practical note/i)).toBeInTheDocument();
  });

  it("saves a plan to localStorage and updates the saved-plan UI", async () => {
    const user = userEvent.setup();
    const setItemSpy = vi.spyOn(Storage.prototype, "setItem");

    render(<TripPlanner />);

    await user.click(screen.getByText("Sanur"));
    await user.click(screen.getByText("Family"));
    await user.click(screen.getByText("Half day"));
    await user.click(
      screen.getByRole("button", { name: /generate itinerary/i })
    );
    await user.click(screen.getByRole("button", { name: /save this plan/i }));

    expect(setItemSpy).toHaveBeenCalledWith(
      STORAGE_KEY,
      expect.stringContaining("Easy Sanur Morning")
    );
    expect(screen.getByText(/plan saved/i)).toBeInTheDocument();

    const savedSection = screen.getByRole("region", { name: /saved plan/i });
    expect(savedSection).toHaveTextContent("Easy Sanur Morning");

    setItemSpy.mockRestore();
  });
});
