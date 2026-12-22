"use client";

import Link from "next/link";
import { fillStep, previewPath, type PreviewRoute } from "./preview-route";
import type { PreviewCopy } from "./preview-copy";
import { FAMILY_SITUATIONS, FAMILY_STEPS, FAMILY_TASKS, type FamilySituation } from "./family-procedure";
import styles from "./de-web-preview.module.css";

export default function FamilyGuide({
  copy,
  route,
  onSituation,
}: {
  copy: PreviewCopy;
  route: PreviewRoute;
  onSituation: (next: FamilySituation) => void;
}) {
  const family = copy.family;
  const step = route.step === "task" ? "task" : "choose";
  const stepIndex = Math.max(0, FAMILY_STEPS.indexOf(step));
  const situation = FAMILY_SITUATIONS.find((item) => item === route.situation) ?? null;
  const task = situation ? family.tasks[situation] : null;
  const backHref = step === "task"
    ? previewPath({ view: "guide", topic: "familie", step: "choose", situation: situation ?? undefined })
    : previewPath({ view: "library", topic: "familie" });
  const nextHref = step === "choose" && situation
    ? previewPath({ view: "guide", topic: "familie", step: "task", situation })
    : null;

  return (
    <section className={styles.section} aria-labelledby="family-title">
      <h1 id="family-title">{family.title}</h1>
      <p>{family.concept}</p>
      <div className={styles.stepHead}>
        <h2>{step === "task" ? family.stepTask : family.stepChoose}</h2>
        <p className={styles.stepIndex}>{fillStep(copy.stepPosition, stepIndex + 1, FAMILY_STEPS.length)}</p>
      </div>
      <fieldset className={styles.panel}>
        <legend>{family.chooseLegend}</legend>
        <p>{family.scope}</p>
        <div className={styles.choices}>
          {FAMILY_SITUATIONS.map((id) => (
            <label className={styles.choice} key={id}>
              <input
                type="radio"
                name="kindergeld-lage"
                value={id}
                checked={situation === id}
                onChange={() => onSituation(id)}
              />
              <span>
                <strong>{family.situations[id].action}</strong>
                {family.situations[id].label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      {step === "task" && situation && task ? (
        <article className={styles.officeCard} data-situation={situation} aria-labelledby="family-action">
          <div className={styles.officeWhere}>
            <p className={styles.officePlace}>{family.situations[situation].action}</p>
            <h3 id="family-action" className={styles.officeName}>{family.situations[situation].label}</h3>
            <p className={styles.officeNote}>{task.advice}</p>
            <p className={styles.officeNote}>{task.detail}</p>
            <p className={styles.officeNote}>{task.reply}</p>
          </div>
          <hr className={styles.officeDivider} />
          <div className={styles.officeDocs}>
            <ul className={styles.docList}>
              {FAMILY_TASKS[situation].map((item) => (
                <li key={item.key}>
                  <a
                    className={item.key === "finder" ? styles.taskLink : styles.officialLink}
                    href={item.href}
                    rel="noopener noreferrer"
                  >
                    {family.links[item.key].label}
                  </a>
                  <span>{family.links[item.key].note}</span>
                </li>
              ))}
            </ul>
            <p className={styles.placeSource}>{family.source}</p>
          </div>
        </article>
      ) : null}
      {step === "task" ? <p className={styles.note}>{family.walked}</p> : null}
      <div className={styles.actions}>
        <Link className={styles.ghost} href={backHref}>{copy.back}</Link>
        {nextHref ? <Link className={styles.button} href={nextHref}>{copy.next}</Link> : <button className={styles.button} type="button" disabled>{copy.next}</button>}
      </div>
    </section>
  );
}
