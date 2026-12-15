"use client";

import styled, { css } from "styled-components";

type Align = "center" | "start";
type Size = "sm" | "md";

const Wrap = styled.div<{ $align: Align; $size: Size }>`
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  min-width: 0;
  color: var(--fg-tertiary);

  ${({ $align }) =>
    $align === "start"
      ? css`
          align-items: flex-start;
          text-align: start;
        `
      : css`
          align-items: center;
          text-align: center;
        `}

  ${({ $size }) =>
    $size === "sm"
      ? css`
          padding: 0;
          font-size: var(--text-meta);
          line-height: var(--text-meta-line-height);
          font-weight: var(--text-meta-weight);
        `
      : css`
          padding: var(--space-stack-loose) var(--space-16);
          font-size: var(--text-body);
          line-height: var(--text-body-line-height);
          font-weight: var(--text-body-weight);
        `}
`;

const Title = styled.p`
  margin: 0;
  font-weight: var(--weight-semibold);
  color: var(--fg-secondary);
`;

const Description = styled.p`
  margin: 0;
  color: var(--fg-tertiary);
`;

interface EmptyStateProps {
  title: string;
  description?: string;
  align?: Align;
  size?: Size;
}

export function EmptyState({
  title,
  description,
  align = "center",
  size = "md",
}: EmptyStateProps) {
  return (
    <Wrap $align={align} $size={size}>
      <Title>{title}</Title>
      {description ? <Description>{description}</Description> : null}
    </Wrap>
  );
}
