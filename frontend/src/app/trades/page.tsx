"use client";

import { Suspense, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import styled, { keyframes } from "styled-components";
import { useListTradesQuery } from "@/lib/api/tradesApi";
import { TradeStatusSchema, type TradeStatus } from "@/lib/schemas";
import { StatusFilter } from "@/components/StatusFilter";
import { TradesTable } from "@/components/TradesTable";
import { EmptyState } from "@/components/ui";

const Header = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--space-16);
  margin-bottom: var(--space-16);

  h1 {
    margin: 0;
    font-size: var(--text-title);
    line-height: var(--text-title-line-height);
    font-weight: var(--text-title-weight);
    letter-spacing: var(--text-title-tracking);
  }
`;

const FilterRow = styled.div`
  margin-bottom: var(--space-16);
`;

const shimmer = keyframes`
  from { transform: translateX(-100%); }
  to { transform: translateX(350%); }
`;

const SkeletonRow = styled.div`
  position: relative;
  overflow: hidden;
  height: var(--row-lg);
  margin-bottom: var(--space-4);
  border-radius: var(--radius-small);
  background: var(--skeleton-base);

  &::after {
    content: "";
    position: absolute;
    inset: 0 auto 0 0;
    width: 40%;
    background: linear-gradient(
      90deg,
      transparent,
      var(--skeleton-pulse),
      transparent
    );
    will-change: transform;
    animation: ${shimmer} 1.2s var(--easing-standard) infinite;
  }
`;

function TableSkeleton() {
  return (
    <div>
      {Array.from({ length: 8 }, (_, i) => (
        <SkeletonRow key={i} />
      ))}
    </div>
  );
}

function parseStatuses(raw: string[]): TradeStatus[] {
  return raw.flatMap((s) => {
    const parsed = TradeStatusSchema.safeParse(s);
    return parsed.success ? [parsed.data] : [];
  });
}

export default function TradesPage() {
  return (
    <Suspense
      fallback={<TableSkeleton />}
    >
      <TradesPageInner />
    </Suspense>
  );
}

function TradesPageInner() {
  const router = useRouter();
  const params = useSearchParams();
  const statuses = parseStatuses(params.getAll("status"));

  const allTradesQuery = useListTradesQuery(undefined);
  const query = useListTradesQuery(
    statuses.length > 0 ? statuses : undefined,
  );
  const trades = query.data ?? [];
  const countSource = allTradesQuery.data ?? trades;

  const counts = useMemo(() => {
    const acc: Record<TradeStatus, number> = {
      dispute: 0,
      submitted: 0,
      confirmed: 0,
      deleted: 0,
      error: 0,
    };
    for (const t of countSource) acc[t.status] += 1;
    return acc;
  }, [countSource]);

  const setStatuses = (next: TradeStatus[]) => {
    const sp = new URLSearchParams();
    next.forEach((s) => sp.append("status", s));
    const qs = sp.toString();
    router.replace(qs ? `/trades?${qs}` : "/trades");
  };

  return (
    <div>
      <Header>
        <div>
          <h1>Trades</h1>
        </div>
      </Header>

      <FilterRow>
        <StatusFilter
          selected={statuses}
          counts={counts}
          onChange={setStatuses}
        />
      </FilterRow>

      {query.isLoading ? (
        <TableSkeleton />
      ) : query.isError ? (
        <EmptyState
          title="Failed to load trades"
          description="Check the API is running on http://localhost:8000."
        />
      ) : (
        <TradesTable
          trades={trades}
          onSelect={(id) => router.push(`/trades/${id}`)}
        />
      )}
    </div>
  );
}
