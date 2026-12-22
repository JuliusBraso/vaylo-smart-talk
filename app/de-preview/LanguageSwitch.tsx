"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { LANGUAGE_OPTIONS, type PreviewLocale } from "./preview-locale";
import styles from "./de-web-preview.module.css";

export function LanguageSwitch({
  locale,
  label,
  listLabel,
  onChange,
}: {
  locale: PreviewLocale;
  label: string;
  listLabel: string;
  onChange: (next: PreviewLocale) => void;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    const selected = listRef.current?.querySelector<HTMLButtonElement>("[aria-selected='true']");
    (selected ?? listRef.current?.querySelector("button"))?.focus();

    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      event.preventDefault();
      setOpen(false);
      buttonRef.current?.focus();
    }

    function onPointer(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }

    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  function select(next: PreviewLocale) {
    onChange(next);
    setOpen(false);
    requestAnimationFrame(() => buttonRef.current?.focus());
  }

  function onListKey(event: KeyboardEvent<HTMLDivElement>) {
    const buttons = [...(listRef.current?.querySelectorAll("button") ?? [])];
    const index = buttons.indexOf(document.activeElement as HTMLButtonElement);
    if (event.key === "ArrowDown") {
      event.preventDefault();
      buttons[(index + 1) % buttons.length]?.focus();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      buttons[(index - 1 + buttons.length) % buttons.length]?.focus();
    } else if (event.key === "Home") {
      event.preventDefault();
      buttons[0]?.focus();
    } else if (event.key === "End") {
      event.preventDefault();
      buttons[buttons.length - 1]?.focus();
    }
  }

  return (
    <div className={styles.lang} ref={rootRef}>
      <button
        ref={buttonRef}
        className={styles.langButton}
        type="button"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={listId}
        onClick={() => setOpen((value) => !value)}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" && !open) {
            event.preventDefault();
            setOpen(true);
          }
        }}
      >
        <svg className={styles.globe} viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.7" />
          <ellipse cx="12" cy="12" rx="4.2" ry="9" fill="none" stroke="currentColor" strokeWidth="1.7" />
          <path d="M3.2 12h17.6M4.6 8.2h14.8M4.6 15.8h14.8" fill="none" stroke="currentColor" strokeWidth="1.7" />
        </svg>
        {label}
      </button>
      {open && (
        <div
          ref={listRef}
          id={listId}
          className={styles.langList}
          role="listbox"
          aria-label={listLabel}
          onKeyDown={onListKey}
        >
          {LANGUAGE_OPTIONS.map((option) => {
            const selected = option.id === locale;
            return (
              <button
                key={option.id}
                className={styles.langOption}
                type="button"
                role="option"
                lang={option.id}
                aria-selected={selected}
                onClick={() => select(option.id)}
              >
                <span>{option.label}</span>
                {selected ? <span aria-hidden="true">✓</span> : null}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
