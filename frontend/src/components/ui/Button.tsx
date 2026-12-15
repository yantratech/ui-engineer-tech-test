"use client";

import styled, { css } from "styled-components";

type Variant = "primary" | "secondary" | "ghost" | "danger";
type Size = "sm" | "md" | "lg";

interface StyleProps {
  $variant?: Variant;
  $size?: Size;
}

const variantStyles = {
  primary: css`
    border-color: var(--brand-control);
    background: var(--brand-control);
    color: var(--brand-on-control);
    --tint-hover: var(--state-hover-on-fill);
    --tint-press: var(--state-press-on-fill);

    &::after {
      inset: calc(-1 * var(--border-width-hairline));
    }
  `,
  secondary: css`
    border-color: var(--border-default);
    background: var(--bg-default);
    color: var(--fg-default);
    --tint-hover: var(--state-hover);
    --tint-press: var(--state-press);

    &:disabled {
      color: var(--fg-disabled);
      border-color: var(--border-divider);
    }
  `,
  ghost: css`
    border-color: transparent;
    background: transparent;
    color: var(--fg-secondary);
    --tint-hover: var(--state-ghost-hover);
    --tint-press: var(--state-ghost-press);
  `,
  danger: css`
    border-color: var(--status-danger-fill-strong);
    background: var(--status-danger-fill-strong);
    color: var(--status-danger-on-fill);
    --tint-hover: var(--state-hover-on-fill);
    --tint-press: var(--state-press-on-fill);

    &::after {
      inset: calc(-1 * var(--border-width-hairline));
    }
  `,
};

const sizeStyles = {
  sm: css`
    height: var(--control-sm-height);
    padding: 0 var(--space-8);
    border-radius: var(--radius-small);
    font-size: var(--text-meta);
    line-height: var(--text-meta-line-height);
    font-weight: var(--text-meta-weight);
  `,
  md: css`
    height: var(--control-md-height);
    padding: 0 var(--space-12);
    border-radius: var(--radius-control);
    font-size: var(--text-control);
    line-height: var(--text-control-line-height);
    font-weight: var(--text-control-weight);
  `,
  lg: css`
    height: var(--control-lg-height);
    padding: 0 var(--space-16);
    border-radius: var(--radius-control-lg);
    font-size: var(--text-control);
    line-height: var(--text-control-line-height);
    font-weight: var(--text-control-weight);
  `,
};

export const Button = styled.button.attrs<StyleProps>(({ type }) => ({
  type: type ?? "button",
}))<StyleProps>`
  position: relative;
  isolation: isolate;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-4);
  flex: 0 0 auto;
  border: var(--border-width-hairline) solid var(--border-default);
  font-family: inherit;
  white-space: nowrap;
  cursor: pointer;

  --tint-rest: transparent;
  --tint-hover: var(--state-hover);
  --tint-press: var(--state-press);
  --tint: var(--tint-rest);

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    border-radius: inherit;
    pointer-events: none;
    background: var(--tint);
    transition: background var(--duration-quick) var(--easing-standard);
  }

  &:hover:not(:disabled) {
    --tint: var(--tint-hover);
  }

  &:active:not(:disabled) {
    --tint: var(--tint-press);
  }

  &:focus-visible {
    outline: none;
    box-shadow: var(--focus-ring);
    --tint: var(--tint-press);
  }

  &:disabled {
    opacity: var(--state-disabled-opacity);
    cursor: default;
  }

  ${({ $size = "md" }) => sizeStyles[$size]}
  ${({ $variant = "primary" }) => variantStyles[$variant]}
`;
