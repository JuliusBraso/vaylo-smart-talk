"use client";

import Link from "next/link";
import { fillStep, previewPath, type PreviewRoute } from "./preview-route";
import type { PreviewCopy } from "./preview-copy";
import { PENSION_SITUATIONS, PENSION_STEPS, PENSION_TASKS, type PensionSituation } from "./pension-procedure";
import styles from "./de-web-preview.module.css";

const SECONDARY = new Set(["advice", "abroad"]);

export default function PensionGuide({
  copy,
  route,
  onSituation,
}: {
  copy: PreviewCopy;
  route: PreviewRoute;
  onSituation: (next: PensionSituation) => void;
}) {
  const pension = copy.pension;
  const step = route.step === "task" ? "task" : "choose";
  const stepIndex = Math.max(0, PENSION_STEPS.indexOf(step));
  const situation = PENSION_SITUATIONS.find((item) => item === route.situation) ?? null;
  const task = situation ? pension.tasks[situation] : null;
  const backHref = step === "task"
    ? previewPath({ view: "guide", topic: "rente", step: "choose", situation: situation ?? undefined })
    : previewPath({ view: "library", topic: "rente" });
  const nextHref = step === "choose" && situation
    ? previewPath({ view: "guide", topic: "rente", step: "task", situation })
    : null;

  return (
    <section className={styles.section} aria-labelledby="pension-title">
      <h1 id="pension-title">{pension.title}</h1>
      <p>{pension.concept}</p>
      <div className={styles.stepHead}>
        <h2>{step === "task" ? pension.stepTask : pension.stepChoose}</h2>
        <p className={styles.stepIndex}>{fillStep(copy.stepPosition, stepIndex + 1, PENSION_STEPS.length)}</p>
      </div>
      <fieldset className={styles.panel}>
        <legend>{pension.chooseLegend}</legend>
        <p>{pension.scope}</p>
        <div className={styles.choices}>
          {PENSION_SITUATIONS.map((id) => (
            <label className={styles.choice} key={id}>
              <input
                type="radio"
                name="rente-lage"
                value={id}
                checked={situation === id}
                onChange={() => onSituation(id)}
              />
              <span>
                <strong>{pension.situations[id].action}</strong>
                {pension.situations[id].label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      {step === "task" && situation && task ? (
        <article className={styles.officeCard} data-situation={situation} aria-labelledby="pension-action">
          <div className={styles.officeWhere}>
            <p className={styles.officePlace}>{pension.situations[situation].action}</p>
            <h3 id="pension-action" className={styles.officeName}>{pension.situations[situation].label}</h3>
            <p className={styles.officeNote}>{task.advice}</p>
            <p className={styles.officeNote}>{task.detail}</p>
            <p className={styles.officeNote}>{task.reply}</p>
          </div>
          <hr className={styles.officeDivider} />
          <div className={styles.officeDocs}>
            <ul className={styles.docList}>
              {PENSION_TASKS[situation].map((item) => (
                <li key={item.key}>
                  <a
                    className={SECONDARY.has(item.key) ? styles.taskLink : styles.officialLink}
                    href={item.href}
                    rel="noopener noreferrer"
                  >
                    {pension.links[item.key].label}
                  </a>
                  <span>{pension.links[item.key].note}</span>
                </li>
              ))}
            </ul>
            <p className={styles.placeSource}>{pension.source}</p>
          </div>
        </article>
      ) : null}
      {step === "task" ? <p className={styles.note}>{pension.walked}</p> : null}
      <div className={styles.actions}>
        <Link className={styles.ghost} href={backHref}>{copy.back}</Link>
        {nextHref ? <Link className={styles.button} href={nextHref}>{copy.next}</Link> : <button className={styles.button} type="button" disabled>{copy.next}</button>}
      </div>
    </section>
  );
}
