"use client";

import styled from "styled-components";
import type { ReactNode } from "react";

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: var(--state-scrim);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-16);
  z-index: var(--layer-modal);
`;

const Box = styled.div`
  background: var(--bg-raised);
  color: var(--fg-default);
  border: var(--border-width-hairline) solid var(--border-subtle);
  border-radius: var(--radius-surface);
  box-shadow: var(--elevation-mid);
  width: 100%;
  max-width: 560px;
  max-height: 100%;
  overflow-y: auto;
`;

const Header = styled.header`
  padding: var(--space-16) var(--space-24);
  border-bottom: var(--border-width-hairline) solid var(--border-divider);
  font-size: var(--text-heading-lg);
  line-height: var(--text-heading-lg-line-height);
  font-weight: var(--text-heading-lg-weight);
  letter-spacing: var(--text-heading-lg-tracking);
`;

const Body = styled.div`
  padding: var(--space-24);
`;

interface DialogProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
}

export function Dialog({ open, onClose, title, children }: DialogProps) {
  if (!open) return null;
  return (
    <Overlay onClick={onClose}>
      <Box
        role="dialog"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
      >
        {title ? <Header>{title}</Header> : null}
        <Body>{children}</Body>
      </Box>
    </Overlay>
  );
}
