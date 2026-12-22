"use client";

import { useEffect, useId, useState } from "react";
import type { PreviewCopy } from "./preview-copy";
import type { MunicipalityHit } from "./municipality-search";
import styles from "./de-web-preview.module.css";

export function MunicipalityField({
  copy,
  label,
  query,
  matches,
  total,
  ready,
  onQuery,
  onSelect,
}: {
  copy: PreviewCopy;
  label?: string;
  query: string;
  matches: readonly MunicipalityHit[];
  total: number;
  ready: boolean;
  onQuery: (value: string) => void;
  onSelect: (hit: MunicipalityHit) => void;
}) {
  const listId = useId();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const typed = query.trim().length >= 2;
  const showList = open && typed && matches.length > 0;
  const activeHit = showList ? matches[Math.min(active, matches.length - 1)] : undefined;
  const status = !typed
    ? ""
    : total === 0
      ? copy.placeNotFound
      : !open
        ? ""
        : total > matches.length
          ? copy.placeRefine
          : copy.placeResultCount.replace("{n}", String(matches.length));
  const statusHidden = status.length === 0 || (total > 0 && total <= matches.length);

  useEffect(() => {
    setActive(0);
  }, [query]);

  function select(hit: MunicipalityHit) {
    setOpen(false);
    onSelect(hit);
  }

  return (
    <div className={styles.placeField}>
      <label htmlFor={`${listId}-input`}>{label ?? copy.placeLabel}</label>
      <input
        id={`${listId}-input`}
        className={styles.placeInput}
        role="combobox"
        type="text"
        value={query}
        disabled={!ready}
        placeholder={copy.placePlaceholder}
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
        aria-autocomplete="list"
        aria-expanded={showList}
        aria-controls={listId}
        aria-activedescendant={activeHit ? `${listId}-${activeHit.ags}` : undefined}
        onChange={(event) => {
          setOpen(event.target.value.trim().length >= 2);
          setActive(0);
          onQuery(event.target.value);
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown") {
            event.preventDefault();
            if (!typed || matches.length === 0) return;
            setOpen(true);
            setActive((current) => (showList ? Math.min(matches.length - 1, current + 1) : 0));
            return;
          }
          if (event.key === "ArrowUp") {
            event.preventDefault();
            if (!showList) return;
            setActive((current) => Math.max(0, current - 1));
            return;
          }
          if (event.key === "Enter" && activeHit) {
            event.preventDefault();
            select(activeHit);
            return;
          }
          if (event.key === "Escape") setOpen(false);
        }}
      />
      {showList && (
        <ul className={styles.suggest} id={listId} role="listbox" aria-label={copy.placeSuggestions}>
          {matches.map((hit, index) => (
            <li
              key={hit.ags}
              id={`${listId}-${hit.ags}`}
              role="option"
              aria-selected={index === active}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => select(hit)}
            >
              <span>{hit.name}</span>
              {hit.namesake && <small>{hit.land} · {hit.kreis}</small>}
            </li>
          ))}
        </ul>
      )}
      <p className={statusHidden ? styles.srOnly : styles.placeStatus} role="status">{status}</p>
      <p className={styles.placeSource}>{copy.placeSource}</p>
    </div>
  );
}
