import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { EmailsPanel } from "@/components/EmailsPanel";
import { renderWithProviders } from "./helpers";
import type { Email } from "@/lib/schemas";

function makeEmail(partial: Partial<Email> & { id: number }): Email {
  return {
    id: partial.id,
    from_name: partial.from_name ?? "Ops Desk",
    from_address: partial.from_address ?? "ops@example.com",
    to: partial.to ?? [{ name: "Client Ops", address: "client@example.com" }],
    cc: partial.cc ?? [],
    subject: partial.subject ?? "Trade confirmation",
    body: partial.body ?? "Full email body content.",
    sent_at: partial.sent_at ?? "2026-02-12T10:00:00Z",
  };
}

describe("EmailsPanel", () => {
  it("renders an empty state when there are no emails", () => {
    renderWithProviders(<EmailsPanel emails={[]} />);
    expect(screen.getByText(/no emails on this trade/i)).toBeInTheDocument();
  });

  it("expands only the latest email by default and toggles on click", async () => {
    const user = userEvent.setup();
    const emails: Email[] = [
      makeEmail({
        id: 1,
        from_name: "Earlier Sender",
        subject: "Initial recap",
        body: "First line of older email\nSecond line of older email",
        sent_at: "2026-02-11T09:00:00Z",
      }),
      makeEmail({
        id: 2,
        from_name: "Latest Sender",
        subject: "Re: Initial recap",
        body: "Latest reply first line\nLatest reply second line",
        sent_at: "2026-02-12T14:30:00Z",
      }),
    ];

    renderWithProviders(<EmailsPanel emails={emails} />);

    const buttons = screen.getAllByRole("button");
    expect(buttons[0]).toHaveAttribute("aria-expanded", "false");
    expect(buttons[1]).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText(/latest reply second line/i)).toBeInTheDocument();
    expect(screen.queryByText(/second line of older email/i)).not.toBeInTheDocument();

    await user.click(buttons[0]);
    expect(buttons[0]).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText(/second line of older email/i)).toBeInTheDocument();

    await user.click(buttons[1]);
    expect(buttons[1]).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByText(/latest reply second line/i)).not.toBeInTheDocument();
  });
});
