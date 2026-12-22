"use client";

import Link from "next/link";
import { fillStep, previewPath, type PreviewRoute } from "./preview-route";
import type { PreviewCopy } from "./preview-copy";
import { HEALTH_SITUATIONS, HEALTH_STEPS, HEALTH_TASKS, type HealthSituation } from "./health-procedure";
import styles from "./de-web-preview.module.css";

export default function HealthGuide({
  copy,
  route,
  onSituation,
}: {
  copy: PreviewCopy;
  route: PreviewRoute;
  onSituation: (next: HealthSituation) => void;
}) {
  const health = copy.health;
  const step = route.step === "task" ? "task" : "choose";
  const stepIndex = Math.max(0, HEALTH_STEPS.indexOf(step));
  const situation = HEALTH_SITUATIONS.find((item) => item === route.situation) ?? null;
  const task = situation ? health.tasks[situation] : null;
  const backHref = step === "task"
    ? previewPath({ view: "guide", topic: "gesundheit", step: "choose", situation: situation ?? undefined })
    : previewPath({ view: "library", topic: "gesundheit" });
  const nextHref = step === "choose" && situation
    ? previewPath({ view: "guide", topic: "gesundheit", step: "task", situation })
    : null;

  return (
    <section className={styles.section} aria-labelledby="health-title">
      <h1 id="health-title">{health.title}</h1>
      <p>{health.concept}</p>
      <div className={styles.stepHead}>
        <h2>{step === "task" ? health.stepTask : health.stepChoose}</h2>
        <p className={styles.stepIndex}>{fillStep(copy.stepPosition, stepIndex + 1, HEALTH_STEPS.length)}</p>
      </div>
      <fieldset className={styles.panel}>
        <legend>{health.chooseLegend}</legend>
        <p>{health.scope}</p>
        <div className={styles.choices}>
          {HEALTH_SITUATIONS.map((id) => (
            <label className={styles.choice} key={id}>
              <input
                type="radio"
                name="krankenkasse-lage"
                value={id}
                checked={situation === id}
                onChange={() => onSituation(id)}
              />
              <span>
                <strong>{health.situations[id].action}</strong>
                {health.situations[id].label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      {step === "task" && situation && task ? (
        <article className={styles.officeCard} data-situation={situation} aria-labelledby="health-action">
          <div className={styles.officeWhere}>
            <p className={styles.officePlace}>{health.situations[situation].action}</p>
            <h3 id="health-action" className={styles.officeName}>{health.situations[situation].label}</h3>
            <p className={styles.officeNote}>{task.advice}</p>
            <p className={styles.officeNote}>{task.detail}</p>
            <p className={styles.officeNote}>{task.reply}</p>
          </div>
          <hr className={styles.officeDivider} />
          <div className={styles.officeDocs}>
            <ul className={styles.docList}>
              {HEALTH_TASKS[situation].map((item) => (
                <li key={item.key}>
                  <a
                    className={item.key === "list" ? styles.officialLink : styles.taskLink}
                    href={item.href}
                    rel="noopener noreferrer"
                  >
                    {health.links[item.key].label}
                  </a>
                  <span>{health.links[item.key].note}</span>
                </li>
              ))}
            </ul>
            <p className={styles.placeSource}>{health.source}</p>
          </div>
        </article>
      ) : null}
      {step === "task" ? <p className={styles.note}>{health.walked}</p> : null}
      <div className={styles.actions}>
        <Link className={styles.ghost} href={backHref}>{copy.back}</Link>
        {nextHref ? <Link className={styles.button} href={nextHref}>{copy.next}</Link> : <button className={styles.button} type="button" disabled>{copy.next}</button>}
      </div>
    </section>
  );
}
