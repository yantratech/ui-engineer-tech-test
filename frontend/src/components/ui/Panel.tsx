"use client";

import styled from "styled-components";
import type { ReactNode } from "react";

const PanelRoot = styled.section`
  background: var(--bg-raised);
  border: var(--border-width-hairline) solid var(--border-default);
  border-radius: var(--radius-surface);
  overflow: hidden;
  min-width: 0;
`;

const PanelHeader = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-8);
  padding: var(--space-row-y) var(--space-16);
  border-bottom: var(--border-width-hairline) solid var(--border-divider);
  min-width: 0;
`;

const HeaderMain = styled.div`
  display: flex;
  align-items: baseline;
  gap: var(--space-8);
  min-width: 0;

  h2 {
    margin: 0;
    font-size: var(--text-heading);
    line-height: var(--text-heading-line-height);
    font-weight: var(--text-heading-weight);
    color: var(--fg-default);
  }
`;

const Count = styled.span`
  font-size: var(--text-meta);
  line-height: var(--text-meta-line-height);
  font-weight: var(--text-meta-weight);
  color: var(--fg-tertiary);
  font-variant-numeric: tabular-nums;
`;

const Actions = styled.div`
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  gap: var(--space-8);
`;

const PanelBody = styled.div`
  padding: var(--space-16);
`;

interface PanelProps {
  title: string;
  count?: number;
  actions?: ReactNode;
  children: ReactNode;
}

export function Panel({ title, count, actions, children }: PanelProps) {
  return (
    <PanelRoot>
      <PanelHeader>
        <HeaderMain>
          <h2>{title}</h2>
          {count !== undefined ? <Count>{count}</Count> : null}
        </HeaderMain>
        {actions ? <Actions>{actions}</Actions> : null}
      </PanelHeader>
      <PanelBody>{children}</PanelBody>
    </PanelRoot>
  );
}
