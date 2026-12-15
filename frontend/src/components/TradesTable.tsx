"use client";

import styled from "styled-components";
import Link from "next/link";
import { Badge, EmptyState, statusTone } from "./ui";
import { formatDate, formatNotional } from "@/lib/format";
import type { Trade } from "@/lib/schemas";

const Frame = styled.div`
  background: var(--bg-default);
  border: var(--border-width-hairline) solid var(--border-default);
  border-radius: var(--radius-control);
  overflow: hidden;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: var(--text-meta);
  line-height: var(--text-meta-line-height);

  th,
  td {
    padding: var(--space-4) var(--space-8);
    border-bottom: var(--border-width-hairline) solid var(--border-divider);
    text-align: left;
    vertical-align: middle;
  }

  th:first-child,
  td:first-child {
    padding-left: var(--space-12);
  }

  th {
    height: var(--row-md);
    background: var(--bg-subtle);
    color: var(--fg-secondary);
    font-weight: var(--text-meta-weight);
    white-space: nowrap;
  }

  td {
    height: var(--row-lg);
    color: var(--fg-default);
  }

  th:nth-child(4),
  td:nth-child(4) {
    text-align: right;
    font-variant-numeric: tabular-nums;
  }

  tbody tr {
    transition: background-color var(--duration-quick) var(--easing-standard);
  }

  tbody tr[data-clickable="true"] {
    cursor: pointer;
  }

  tbody tr[data-clickable="true"]:focus-visible {
    outline: none;
    box-shadow: inset 0 0 0 var(--border-width-rule) var(--fg-default);
  }

  tbody tr:hover {
    background: var(--state-hover);
  }

  tbody tr:active {
    background: var(--state-press);
  }

  tbody tr:last-child td {
    border-bottom: 0;
  }
`;

const TradeLink = styled(Link)`
  color: var(--fg-link);
  text-decoration: none;
  &:hover {
    text-decoration: underline;
  }
`;

interface TradesTableProps {
  trades: Trade[];
  onSelect?: (id: string) => void;
}

export function TradesTable({ trades, onSelect }: TradesTableProps) {
  if (trades.length === 0) {
    return (
      <Frame>
        <EmptyState
          title="No trades found"
          description="Try adjusting or clearing the status filter."
        />
      </Frame>
    );
  }

  const handleRowClick = (
    e: React.MouseEvent<HTMLTableRowElement>,
    id: string,
  ) => {
    if (!onSelect) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    if ((e.target as HTMLElement).closest("a, button")) return;
    if (window.getSelection()?.toString()) return;
    onSelect(id);
  };

  const handleRowKeyDown = (
    e: React.KeyboardEvent<HTMLTableRowElement>,
    id: string,
  ) => {
    if (!onSelect || (e.key !== "Enter" && e.key !== " ")) return;
    if ((e.target as HTMLElement).closest("a, button")) return;
    e.preventDefault();
    onSelect(id);
  };

  return (
    <Frame>
      <Table>
        <thead>
          <tr>
            <th>Trade ID</th>
            <th>Counterparty</th>
            <th>Product</th>
            <th>Notional</th>
            <th>Trade date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {trades.map((t) => (
            <tr
              key={t.id}
              data-clickable={onSelect ? "true" : undefined}
              tabIndex={onSelect ? 0 : undefined}
              aria-label={onSelect ? `Open trade ${t.trade_id}` : undefined}
              onClick={(e) => handleRowClick(e, t.id)}
              onKeyDown={(e) => handleRowKeyDown(e, t.id)}
            >
              <td>
                <TradeLink
                  href={`/trades/${t.id}`}
                  tabIndex={onSelect ? -1 : undefined}
                >
                  {t.trade_id}
                </TradeLink>
              </td>
              <td>{t.counterparty_name}</td>
              <td>{t.product_type}</td>
              <td>{formatNotional(t.notional_amount, t.currency_code)}</td>
              <td>{formatDate(t.trade_date)}</td>
              <td>
                <Badge $tone={statusTone(t.status)}>{t.status}</Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Frame>
  );
}
