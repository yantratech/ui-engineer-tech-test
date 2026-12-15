"use client";

import { useMemo, useState } from "react";
import styled from "styled-components";
import { Panel, EmptyState } from "./ui";
import { formatDateTime } from "@/lib/format";
import type { Email } from "@/lib/schemas";

const List = styled.ol`
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: var(--space-row-y);
`;

const Item = styled.li`
  border: var(--border-width-hairline) solid var(--border-default);
  background: var(--bg-default);
  border-radius: var(--radius-control-lg);
  overflow: hidden;
  min-width: 0;
`;

const Trigger = styled.button`
  display: block;
  width: 100%;
  border: 0;
  background: transparent;
  padding: var(--space-row-y) var(--space-16);
  text-align: left;
  font-family: inherit;
  color: inherit;
  cursor: pointer;
  transition: background-color var(--duration-quick) var(--easing-standard);

  &:hover {
    background: var(--state-hover);
  }

  &:active {
    background: var(--state-press);
  }

  &:focus-visible {
    outline: none;
    box-shadow: inset 0 0 0 var(--border-width-rule) var(--fg-default);
  }
`;

const TopRow = styled.span`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-stack-tight);
`;

const Sender = styled.span`
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
`;

const Who = styled.span`
  font-size: var(--text-body-compact);
  line-height: var(--text-body-compact-line-height);
  font-weight: var(--weight-medium);
  color: var(--fg-default);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const Addr = styled.span`
  font-size: var(--text-meta);
  line-height: var(--text-meta-line-height);
  font-weight: var(--text-meta-weight);
  color: var(--fg-tertiary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const Trail = styled.span`
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  gap: var(--space-6);
  color: var(--fg-tertiary);
`;

const Time = styled.time`
  font-size: var(--text-meta);
  line-height: var(--text-meta-line-height);
  font-weight: var(--text-meta-weight);
  color: var(--fg-tertiary);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
`;

const Chevron = styled.svg<{ $open: boolean }>`
  flex: 0 0 auto;
  color: var(--fg-tertiary);
  transform: rotate(${({ $open }) => ($open ? "0deg" : "-90deg")});
  transition: transform var(--duration-quick) var(--easing-standard);
`;

const Subject = styled.span`
  display: block;
  margin-top: var(--space-stack-tight);
  font-size: var(--text-heading);
  line-height: var(--text-heading-line-height);
  font-weight: var(--text-heading-weight);
  color: var(--fg-default);
  overflow-wrap: anywhere;
`;

const Snippet = styled.span`
  display: block;
  margin-top: var(--space-4);
  font-size: var(--text-meta);
  line-height: var(--text-meta-line-height);
  font-weight: var(--text-meta-weight);
  color: var(--fg-tertiary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const Content = styled.div`
  padding: 0 var(--space-16) var(--space-row-y);
`;

const Recipients = styled.dl`
  margin: 0 0 var(--space-stack-tight);
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: var(--space-2) var(--space-stack-tight);
  font-size: var(--text-meta);
  line-height: var(--text-meta-line-height);
  font-weight: var(--text-meta-weight);
  color: var(--fg-tertiary);

  dt {
    color: var(--fg-tertiary);
  }

  dd {
    margin: 0;
    color: var(--fg-tertiary);
    overflow-wrap: anywhere;
  }
`;

const Body = styled.p`
  margin: 0;
  padding-top: var(--space-row-y);
  border-top: var(--border-width-hairline) solid var(--border-divider);
  font-size: var(--text-body);
  line-height: var(--text-body-line-height);
  font-weight: var(--text-body-weight);
  color: var(--fg-secondary);
  white-space: pre-wrap;
  overflow-wrap: anywhere;
`;

function previewLine(body: string | null): string | null {
  if (!body) return null;
  const line = body
    .split("\n")
    .map((l) => l.trim())
    .find(Boolean);
  return line ?? null;
}

export function EmailsPanel({ emails }: { emails: Email[] }) {
  const [overrides, setOverrides] = useState<Record<number, boolean>>({});
  const latestId = useMemo(
    () => {
      let latestId: number | null = null;
      let latestTime = Number.NEGATIVE_INFINITY;
      for (const email of emails) {
        const sentTime = email.sent_at ? Date.parse(email.sent_at) : Number.NaN;
        if (Number.isFinite(sentTime) && sentTime > latestTime) {
          latestId = email.id;
          latestTime = sentTime;
        }
      }
      return latestId ?? emails.at(-1)?.id ?? null;
    },
    [emails],
  );

  const isOpen = (id: number) => overrides[id] ?? id === latestId;

  const toggle = (id: number) => {
    setOverrides((prev) => ({
      ...prev,
      [id]: !(prev[id] ?? id === latestId),
    }));
  };

  if (emails.length === 0) {
    return (
      <Panel title="Emails" count={0}>
        <EmptyState
          title="No emails on this trade"
          description="Emails from the counterparty will appear here once received."
          align="start"
          size="sm"
        />
      </Panel>
    );
  }

  return (
    <Panel title="Emails" count={emails.length}>
      <List>
        {emails.map(
          ({ id, from_name, from_address, to, cc, subject, body, sent_at }) => {
            const open = isOpen(id);
            const snippet = !open ? previewLine(body) : null;
            const bodyId = `email-body-${id}`;

            return (
              <Item key={id}>
                <Trigger
                  type="button"
                  aria-expanded={open}
                  aria-controls={bodyId}
                  onClick={() => toggle(id)}
                >
                  <TopRow>
                    <Sender>
                      <Who>{from_name}</Who>
                      {from_address ? <Addr>{from_address}</Addr> : null}
                    </Sender>
                    <Trail>
                      <Time dateTime={sent_at ?? undefined}>
                        {formatDateTime(sent_at)}
                      </Time>
                      <Chevron
                        $open={open}
                        width="14"
                        height="14"
                        viewBox="0 0 16 16"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M4 6L8 10L12 6"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </Chevron>
                    </Trail>
                  </TopRow>
                  {subject ? <Subject>{subject}</Subject> : null}
                  {snippet ? <Snippet>{snippet}</Snippet> : null}
                </Trigger>

                {open ? (
                  <Content id={bodyId}>
                    {to.length > 0 || cc.length > 0 ? (
                      <Recipients>
                        {to.length > 0 ? (
                          <>
                            <dt>To</dt>
                            <dd>{to.map((r) => r.name).join(", ")}</dd>
                          </>
                        ) : null}
                        {cc.length > 0 ? (
                          <>
                            <dt>Cc</dt>
                            <dd>{cc.map((r) => r.name).join(", ")}</dd>
                          </>
                        ) : null}
                      </Recipients>
                    ) : null}
                    {body ? <Body>{body}</Body> : null}
                  </Content>
                ) : null}
              </Item>
            );
          },
        )}
      </List>
    </Panel>
  );
}
