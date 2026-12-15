"use client";

import { use } from "react";
import Link from "next/link";
import styled, { keyframes } from "styled-components";
import { useGetTradeQuery } from "@/lib/api/tradesApi";
import { TradeMetadata } from "@/components/TradeMetadata";
import { EmailsPanel } from "@/components/EmailsPanel";
import { NotesPanel } from "@/components/NotesPanel";

const Back = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: var(--space-4);
  margin-bottom: var(--space-stack);
  color: var(--fg-link);
  text-decoration: none;
  font-size: var(--text-body);
  line-height: var(--text-body-line-height);
  font-weight: var(--text-body-weight);

  &:hover {
    text-decoration: underline;
  }

  &:focus-visible {
    outline: none;
    text-decoration: underline;
    background: var(--state-press);
    border-radius: var(--radius-mark);
    box-shadow: var(--focus-ring);
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr);
  gap: var(--space-stack);
  margin-top: var(--space-stack);
  align-items: start;

  @media (max-width: 768px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const pulse = keyframes`
  0%, 100% { background-color: var(--skeleton-base); }
  50% { background-color: var(--skeleton-pulse); }
`;

const SkeletonSurface = styled.div<{ $height: number }>`
  height: ${({ $height }) => $height}px;
  border-radius: var(--radius-surface);
  border: var(--border-width-hairline) solid var(--border-default);
  background: var(--skeleton-base);
  animation: ${pulse} calc(var(--duration-slowest) * 2) var(--easing-standard)
    infinite;
`;

function TradeDetailSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading trade">
      <SkeletonSurface $height={148} />
      <Grid>
        <SkeletonSurface $height={260} />
        <SkeletonSurface $height={260} />
      </Grid>
    </div>
  );
}

export default function TradeDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const query = useGetTradeQuery(id);

  if (query.isLoading) {
    return <TradeDetailSkeleton />;
  }

  if (query.isError || !query.data) {
    return null;
  }

  const trade = query.data;

  return (
    <div>
      <Back href="/trades">
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M10 3.5L5.5 8L10 12.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        Back to trades
      </Back>
      <TradeMetadata trade={trade} />
      <Grid>
        <EmailsPanel emails={trade.emails} />
        <NotesPanel
          tradeId={trade.id}
          status={trade.status}
          notes={trade.notes}
        />
      </Grid>
    </div>
  );
}
