"use client";

import styled from "styled-components";
import type { TradeStatus } from "@/lib/schemas";

const ALL_STATUSES: TradeStatus[] = [
  "dispute",
  "submitted",
  "confirmed",
  "deleted",
  "error",
];

const Track = styled.div`
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-2);
  min-height: var(--control-sm-height);
  background: var(--bg-tint);
  border-radius: var(--radius-small);
`;

const Segment = styled.button<{ $active: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: var(--space-4);
  height: var(--control-xs-height);
  padding: 0 var(--space-8);
  border: var(--border-width-hairline) solid transparent;
  border-radius: max(
    var(--radius-mark),
    calc(var(--radius-small) - var(--space-2))
  );
  background: ${({ $active }) => ($active ? "var(--bg-default)" : "transparent")};
  box-shadow: ${({ $active }) => ($active ? "var(--elevation-low)" : "none")};
  color: ${({ $active }) =>
    $active ? "var(--fg-default)" : "var(--fg-secondary)"};
  font-family: inherit;
  font-size: var(--text-meta);
  line-height: var(--text-meta-line-height);
  font-weight: var(--text-meta-weight);
  text-transform: capitalize;
  white-space: nowrap;
  cursor: pointer;
  transition:
    color var(--duration-fast) var(--easing-standard),
    background-color var(--duration-fast) var(--easing-standard),
    box-shadow var(--duration-fast) var(--easing-standard);

  &:hover {
    background: ${({ $active }) =>
      $active ? "var(--bg-default)" : "var(--state-hover)"};
  }

  &:active {
    background: ${({ $active }) =>
      $active ? "var(--bg-default)" : "var(--state-press)"};
  }

  &:focus-visible {
    outline: none;
    box-shadow: ${({ $active }) =>
      $active
        ? "var(--focus-ring), var(--elevation-low)"
        : "var(--focus-ring)"};
  }

  .count {
    font-size: var(--text-meta);
    line-height: var(--text-meta-line-height);
    color: ${({ $active }) =>
      $active ? "var(--fg-secondary)" : "var(--fg-tertiary)"};
    font-variant-numeric: tabular-nums;
  }
`;

interface StatusFilterProps {
  selected: TradeStatus[];
  counts: Record<TradeStatus, number>;
  onChange: (next: TradeStatus[]) => void;
}

export function StatusFilter({
  selected,
  counts,
  onChange,
}: StatusFilterProps) {
  const toggle = (s: TradeStatus) => {
    if (selected.includes(s)) {
      onChange(selected.filter((x) => x !== s));
    } else {
      onChange([...selected, s]);
    }
  };

  return (
    <Track role="group" aria-label="Filter by status">
      {ALL_STATUSES.map((s) => {
        const active = selected.includes(s);
        return (
          <Segment
            key={s}
            type="button"
            $active={active}
            aria-pressed={active}
            onClick={() => toggle(s)}
          >
            <span>{s}</span>
            <span className="count">{counts[s] ?? 0}</span>
          </Segment>
        );
      })}
    </Track>
  );
}
