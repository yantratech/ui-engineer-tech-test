"use client";

import styled, { keyframes } from "styled-components";

const spin = keyframes`
  to { transform: rotate(360deg); }
`;

export const Spinner = styled.span.attrs({
  role: "status",
  "aria-label": "Loading",
})`
  display: inline-block;
  width: var(--icon-default);
  height: var(--icon-default);
  border-radius: var(--radius-pill);
  border: var(--border-width-rule) solid var(--border-default);
  border-top-color: var(--brand-control);
  animation: ${spin} var(--duration-slowest) linear infinite;
`;
