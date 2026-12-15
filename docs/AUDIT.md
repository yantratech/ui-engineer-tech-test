# Audit

> **Write this file yourself, in your own words.** No AI drafting, rewriting or polishing; a spellchecker is fine. See the AI policy in `BRIEF.md`.

Part 1: your review of the trades list migration (`/trades`) against the design reference.

## 1a. Component review

The page title, status filter, trades table, status badges and base styles. Write it the way you'd leave comments on a pull request, in your own words. For each issue, it helps to cover:

- where it is
- what you expected from the system, and what the build does instead
- how you found it, if it wasn't on the static screen
- how much it matters: would you block the merge, ticket it as a follow-up, or call it a nit?
- what you did about it: fixed it, deferred it, or would raise it with design

Quote values where you can (px, hex, token names, ms). Group and order the issues however makes sense to you. A few sentences each is plenty.


## Review comments

### Page header

(fix before merge) The header on the trades page has a font size of `18px`, which does not match the `--text-title` token, which specifies a font size of `24px`. It also differs from the `h1` styles in the reference, where `h1` has a font size of `13px` and a line height of `20px`.

### Status filter

In the reference, we have two types of filters. On the Lattice page, a segmented control component is used for switching between views and trade dates. For the statuses, there is a status group bar. The user can choose several statuses. Selected statuses are shown in the chip with a "Clear" button to remove filtering by status. 

(follow-up) Yantra trades page uses a segmented control component for status filtering. For consistent migration to Arch styles, I suggest using the same component for the same functionality and using a status group bar with the chip of selected statuses. For the current iteration of the migration, I think it’s fine to keep the existing component and just adjust the styles.

(fix before merge) The styles for the segmented control on a trades page don't match the styles from the reference page. The total height of the status filter in the reference design is `24px`, whereas on the trades page it is `28px`. The horizontal padding for buttons is `8px` in the reference design and `12px` on the trades page. The background looks darker on the trades page than in the reference, even though both use the same background colour value. This is because the main background of the trades page is not white, and the filter background has some transparency. Regarding typography, the reference uses a font size of `12px` and a line height of `16px`, whereas the trades page uses `14px` and `20px`, respectively. There are also no "hover" or "active" states. I suggest to fix these styles according to the reference page. 

(fix before merge) Also, the behaviour of the status filter on the trades page is confusing. When at least one status is selected, the count for other non-selected statuses resets to zero. 

Having the `aria-pressed` attribute in status filters is good for accessibility. 

### Table

The table visually differs from the reference, although some of its styles are already correct.

(fix before merge) Table rows have different heights. In the reference, the row height is `40px`, whereas on the trades page it is `48px`. This is a noticeable increase of `8px`.

(nit) Table header cells in the reference use `--bg-default` as their background colour and `--fg-tertiary` for header text, whereas the trades page uses `--bg-subtle` and `--fg-secondary` correspondingly. The background colour for header cells in the reference is determined by `.table[data-head-tone="quiet"]` styles. So the table on the trades page uses the correct background style for the default table, but may need an additional `data-head-tone` attribute and corresponding styles in Yantra styles or an update to the styles of a current trades table. (Upd: I have noticed that the view without grouping the table has `data-head-tone="subtle"`, which uses `--bg-subtle` for header cells. That means that for the current Yantra trades list, only the text colour in the table cells should be fixed, and other styles should be added alongside the grouping feature for the table view.)

(fix before merge) The link color is hardcoded, instead of using a CSS token.

(follow-up after new layout) The reference table does not have an outer border or rounded corners, whereas the table on the trades page has a visible border and rounder corners. I assume these differences are related to the page layout rather than the table component itself. The layout styles may need to be adjusted to match the reference. After that, we can change the table width to 100% and remove the outer table border and border radius. 

(nit) Row hover uses the correct `--state-hover` token, but its transition is set to `background-colour 300ms ease-in`. The reference page uses `background-color var(--duration-quick) var(--easing-standard)`, where `--duration-quick` is `110ms`, for `.table tbody tr.table-row > td` elements. This transition style is absent on the Yantra page. We should update the styles according to the reference. 

The padding for table cells matches the reference styles.

The font size and line height are also correct.

(follow-up) In the reference, the entire trade row is clickable, whereas on the trades page only the Trade ID link is clickable. Making the entire row clickable would provide a better user experience.

### Status badges

(follow-up) The badges have different markup structures. In the reference, they consist of nested spans: a badge wrapper and a badge label. On the trades page, there is only one span containing all the styles. I don't think we necessarily need to replicate the exact markup from the reference, as long as the current structure remains maintainable and supports the required styling and accessibility.

The typography tokens for font size, weight, and line height match.

(fix before merge) The padding and badge height are also correct. However, the border radius in the reference is `6px`, using the `--radius-small` token, whereas the trades page uses the more rounded `--radius-pill` token.

(follow-up) Additionally, the trades page applies `text-transform: capitalize` to badges, whereas the reference does not use this transformation. I recommend removing `text-transform: capitalize` and ensuring that status labels are consistent across the application. Ideally, status values should be standardised on the backend. Alternatively, a mapping between backend status values and user-facing labels could be implemented on the frontend to ensure consistent formatting and naming.

(follow-up) The badge colours use the warning, success, and danger colour tokens. However, the mapping between statuses and colour tokens should be clarified. For example, the **"Disputed"** status uses the `danger` token in the reference trade drawer, whereas the trades page uses `warning` for the equivalent status. 

(follow-up) In the same context, badge styles are different. In reference table statuses have neutral badge styles in the table, where on Yantra trades page it is coloured. I think that colour coding of statuses on the page where there are no sections by status is better than neutral statuses, so I would keep them coloured in the first iteration. These badge statuses should match the status filter colours. 

### Common styles

The Figtree font and base typography styles are correctly applied.

(fix before merge) On the trades page, `:focus-visible` uses the legacy theme colour. In contrast, the reference page uses the darker `--fg-default` colour without an `outline-offset`.

(fix before merge) The skeleton styles on the trades page do not use the corresponding design tokens: `--skeleton-base` and `--skeleton-pulse`.

### AI findings
- (fix before merge) @keyframes shimmer animates `left` from -40% to 100%. This triggers layout/paint on every frame, rather than using a composited `transform: translateX(...)`.
- (nit) In reference.html, numeric cells (.table-cell[data-kind="number"]) are right-aligned and use font-variant-numeric: tabular-nums.
- (fix before merge) Empty state for the table is missing.
- In globalStyle.ts, there is `background: var(--bg-subtle) (#F0F2F1)`, whereas in reference.html, the `body` has `var(--bg-sunken) (#DFE2E1)` (However, the content background in Arch is white, so this bg colour is not useful css rule).

## 1b. Closing the gap

A few paragraphs: what you'd change next to make the page feel like it belongs in Arch, in what order and why, what's missing from the system to get there, and what you'd ask design before starting.

For the look and feel of the Arch app, I would start to update the Yantra app layout by updating the topbar, adding a left sidebar and making the main content section the full height of the window. For this stage of migration I would also use brand colour which is mint green colour and its shades. 

Next, I would work on the table page composition. Make the width of the table 100% of the main content section. Add horizontal scroll. Currently, on the Yantra trades page, when the size of the window is narrow, the content in the table outside the screen width cannot be seen. More advanced features like multiselect, actions with multiple list items and sorting by field I would add later, not at the early stage of migration. 

The finishing touches for migrations would be to reconcile the discrepancy in styles between the current trades page and reference page (described in 1a). It would also be good to adjust the styles for the trade page: update the email thread, the notes section, and the trade card itself.

I would ask before migration the following questions:
- Should the trades page have the same grouping by status for the trades list? Or, for the initial migration, is it okay to keep the list flat?
- What type of status filter should we use? Should we keep the segmented control, or switch to status filters from the Lattice page with coloured buttons, a chip showing the selected option, and a "Clear" button?
- Should the Yantra app be responsive, and what is expected to show on mobile? 
- Should we keep a separate page for trade for the first iteration of migration, or add a drawer like in the Arch app?
- What colours should we use for each status in the filter?

Overall, using the Arch layout with brand colour and adjusting styles should make Yantra the app from the same ecosystem. Layout will set the area for the main content and the background and width for the table. After this it is easier to fnish with the small details. 

## The system itself

Anything where the system looks wrong, inconsistent, or says nothing about something the product needs.

- There are no distinct patterns for what a flat list should look like. On the Lattice page, it doesn't have pagination, but the Trade support inbox does. 
- It is not obvious how many total items are in the list shown when using the status filter. E.g. "55 open" shows items filtered by trade date, but it is not obvious how many items are in the table after filtering by status. 
- Also, when on a flat list, the user filters items by status, the flat list becomes a grouped list. After resetting the status filter, the list persists as a grouped list, not a flat list. 

### AI findings
- Text contrast for normal texts is lower than reccommended WCAG AA — 4.5:1.
- `--corner-shape-smooth: superellipse(1.6)` and `corner-shape` (appears 86 times in reference.html) are experimental properties (supported only in the latest versions of Chromium; disabled in Safari and Firefox).
- Discrepancies between tokens.css and reference.html: some of the tokens relied upon by reference.html are not exported in tokens.css (for example, `--focus-ring-inset`, `--loader-sweep`, as well as variables for component sizes/widths).
- In the reference there is no example of the standalone page. 
- Missing references for error loading state. 
- Skeleton pattern usage in not showed on the reference page. 