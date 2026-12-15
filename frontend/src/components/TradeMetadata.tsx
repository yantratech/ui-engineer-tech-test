"use client";

import styled from "styled-components";
import { Badge, statusTone } from "./ui";
import { formatDate, formatNotional } from "@/lib/format";
import type { TradeDetail } from "@/lib/schemas";

const Wrap = styled.div`
  background: var(--bg-raised);
  border: var(--border-width-hairline) solid var(--border-default);
  border-radius: var(--radius-surface);
  overflow: hidden;
  min-width: 0;
`;

const Top = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-16);
  padding: var(--space-16);
  border-bottom: var(--border-width-hairline) solid var(--border-divider);
`;

const HeadingGroup = styled.div`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
`;

const Id = styled.p`
  margin: 0;
  font-family: var(--family-mono);
  font-size: var(--text-meta);
  line-height: var(--text-meta-line-height);
  font-weight: var(--text-meta-weight);
  color: var(--fg-tertiary);
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
`;

const Title = styled.h1`
  margin: 0;
  font-size: var(--text-heading-lg);
  line-height: var(--text-heading-lg-line-height);
  font-weight: var(--text-heading-lg-weight);
  letter-spacing: var(--text-heading-lg-tracking);
  color: var(--fg-default);
`;

const Fields = styled.dl`
  margin: 0;
  padding: var(--space-16);
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--space-16);

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

const Field = styled.div`
  min-width: 0;

  dt {
    font-size: var(--text-label);
    line-height: var(--text-label-line-height);
    font-weight: var(--text-label-weight);
    color: var(--fg-tertiary);
  }

  dd {
    margin: var(--space-4) 0 0;
    font-size: var(--text-body);
    line-height: var(--text-body-line-height);
    font-weight: var(--text-body-weight);
    color: var(--fg-default);
    font-variant-numeric: tabular-nums;
    overflow-wrap: anywhere;
  }
`;

export function TradeMetadata({ trade }: { trade: TradeDetail }) {
  return (
    <Wrap>
      <Top>
        <HeadingGroup>
          <Id>{trade.trade_id}</Id>
          <Title>{trade.counterparty_name}</Title>
        </HeadingGroup>
        <Badge $tone={statusTone(trade.status)}>{trade.status}</Badge>
      </Top>
      <Fields>
        <Field>
          <dt>Product</dt>
          <dd>{trade.product_type}</dd>
        </Field>
        <Field>
          <dt>Notional</dt>
          <dd>{formatNotional(trade.notional_amount, trade.currency_code)}</dd>
        </Field>
        <Field>
          <dt>Trade date</dt>
          <dd>{formatDate(trade.trade_date)}</dd>
        </Field>
        <Field>
          <dt>Maturity</dt>
          <dd>{formatDate(trade.maturity_date)}</dd>
        </Field>
      </Fields>
    </Wrap>
  );
}
