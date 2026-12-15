"use client";

import { useState } from "react";
import styled, { css, keyframes } from "styled-components";
import { Button, Panel, EmptyState } from "./ui";
import { useSubmitNoteMutation } from "@/lib/api/tradesApi";
import { formatDateTime } from "@/lib/format";
import { BREAK_STATUSES, type Note, type TradeStatus } from "@/lib/schemas";

const noteEnter = keyframes`
  from {
    opacity: 0;
    transform: translateY(4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const List = styled.ol`
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: var(--space-row-y);
`;

const Item = styled.li<{ $recent?: boolean }>`
  padding: 0 0 0 var(--space-row-y);
  border-left: var(--border-width-rule) solid
    ${({ $recent }) => ($recent ? "var(--brand-fill)" : "var(--border-divider)")};
  min-width: 0;
  transition: border-color var(--duration-slow) var(--easing-standard);

  ${({ $recent }) =>
    $recent &&
    css`
      animation: ${noteEnter} var(--duration-moderate) var(--easing-entrance);
    `}

  p {
    margin: 0;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    font-size: var(--text-body);
    line-height: var(--text-body-line-height);
    font-weight: var(--text-body-weight);
    color: var(--fg-default);
  }

  time {
    display: block;
    margin-top: var(--space-4);
    font-size: var(--text-meta);
    line-height: var(--text-meta-line-height);
    font-weight: var(--text-meta-weight);
    color: var(--fg-tertiary);
    font-variant-numeric: tabular-nums;
  }
`;

const Form = styled.form`
  display: grid;
  gap: var(--space-stack-tight);
  margin-top: var(--space-stack);
  padding-top: var(--space-stack);
  border-top: var(--border-width-hairline) solid var(--border-divider);
`;

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-4);

  label {
    font-size: var(--text-label);
    line-height: var(--text-label-line-height);
    font-weight: var(--text-label-weight);
    color: var(--fg-tertiary);
  }

  textarea {
    display: block;
    width: 100%;
    min-height: 80px;
    padding: var(--space-8);
    border: var(--border-width-hairline) solid var(--border-control);
    border-radius: var(--radius-control);
    background: var(--bg-default);
    color: var(--fg-default);
    font-family: inherit;
    font-size: var(--text-control);
    line-height: var(--text-control-line-height);
    font-weight: var(--text-control-weight);
    resize: vertical;
    transition:
      border-color var(--duration-quick) var(--easing-standard),
      box-shadow var(--duration-quick) var(--easing-standard);

    &::placeholder {
      color: var(--fg-placeholder);
    }

    &:hover:not(:disabled) {
      border-color: var(--border-strong);
    }

    &:focus {
      outline: none;
      border-color: var(--border-strong);
    }

    &:focus-visible {
      box-shadow: var(--focus-ring);
    }

    &[aria-invalid="true"] {
      border-color: var(--status-danger-border);
    }
  }
`;

const Row = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-8);
`;

const Count = styled.span`
  font-size: var(--text-meta);
  line-height: var(--text-meta-line-height);
  font-weight: var(--text-meta-weight);
  color: var(--fg-tertiary);
  font-variant-numeric: tabular-nums;
`;

const ErrorText = styled.p`
  margin: 0;
  font-size: var(--text-meta);
  line-height: var(--text-meta-line-height);
  font-weight: var(--text-meta-weight);
  color: var(--status-danger-fg);
`;

interface NotesPanelProps {
  tradeId: string;
  status: TradeStatus;
  notes: Note[];
}

export function NotesPanel({ tradeId, status, notes }: NotesPanelProps) {
  const [draft, setDraft] = useState("");
  const [recentNoteId, setRecentNoteId] = useState<number | null>(null);
  const [submitNote, { isLoading, error }] = useSubmitNoteMutation();

  const canSubmit = BREAK_STATUSES.has(status);

  const submit = () => {
    const trimmed = draft.trim();
    if (!trimmed || isLoading) return;
    submitNote({ tradeId, content: trimmed }).then((result) => {
      if ("data" in result && result.data) {
        setDraft("");
        setRecentNoteId(result.data.id);
      }
    });
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submit();
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      submit();
    }
  };

  return (
    <Panel title="Notes" count={notes.length}>
      {notes.length === 0 ? (
        <EmptyState
          title="No notes yet"
          description={
            canSubmit
              ? "Add the first note to help inform future agentic processes."
              : "Notes can be added once this trade enters a break status."
          }
          align="start"
          size="sm"
        />
      ) : (
        <List>
          {notes.map((n) => (
            <Item key={n.id} $recent={n.id === recentNoteId}>
              <p>{n.content}</p>
              <time dateTime={n.created_at}>
                {formatDateTime(n.created_at)}
              </time>
            </Item>
          ))}
        </List>
      )}

      {canSubmit ? (
        <Form onSubmit={onSubmit}>
          <Field>
            <label htmlFor="note">Add a note</label>
            <textarea
              id="note"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={onKeyDown}
              placeholder="Add a note…"
              maxLength={500}
              disabled={isLoading}
              aria-invalid={error ? true : undefined}
            />
          </Field>
          <Row>
            <Count>{draft.length} / 500</Count>
            <Button type="submit" disabled={!draft.trim() || isLoading}>
              {isLoading ? "Saving…" : "Save note"}
            </Button>
          </Row>
          {error ? (
            <ErrorText>
              {"status" in error
                ? `Request failed (${error.status}).`
                : "Something went wrong. Please try again."}
            </ErrorText>
          ) : null}
        </Form>
      ) : null}
    </Panel>
  );
}
