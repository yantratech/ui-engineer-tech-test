import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { NotesPanel } from "@/components/NotesPanel";
import { renderWithProviders } from "./helpers";

describe("NotesPanel", () => {
  it("hides the submission form for non-break statuses", () => {
    renderWithProviders(
      <NotesPanel
        tradeId="00000000-0000-0000-0000-000000000000"
        status="confirmed"
        notes={[]}
      />,
    );
    expect(screen.queryByLabelText(/add a note/i)).not.toBeInTheDocument();
    expect(
      screen.getByText(/notes can be added once this trade/i),
    ).toBeInTheDocument();
  });

  it("shows the submission form when the trade is in dispute", () => {
    renderWithProviders(
      <NotesPanel
        tradeId="00000000-0000-0000-0000-000000000000"
        status="dispute"
        notes={[]}
      />,
    );
    expect(screen.getByLabelText(/add a note/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /save note/i }),
    ).toBeInTheDocument();
  });

  it("disables the save button until non-whitespace text is entered", async () => {
    const user = userEvent.setup();
    renderWithProviders(
      <NotesPanel
        tradeId="00000000-0000-0000-0000-000000000000"
        status="dispute"
        notes={[]}
      />,
    );

    const textarea = screen.getByLabelText(/add a note/i);
    const button = screen.getByRole("button", { name: /save note/i });

    expect(button).toBeDisabled();

    await user.type(textarea, "   ");
    expect(button).toBeDisabled();

    await user.type(textarea, "Checked recap with desk");
    expect(button).toBeEnabled();
  });
});
