"use client";

import Link from "next/link";
import { fillStep, previewPath, type PreviewRoute } from "./preview-route";
import type { PreviewCopy } from "./preview-copy";
import { TAX_SITUATIONS, TAX_STEPS, TAX_TASKS, type TaxSituation } from "./tax-procedure";
import styles from "./de-web-preview.module.css";

export default function TaxGuide({
  copy,
  route,
  onSituation,
}: {
  copy: PreviewCopy;
  route: PreviewRoute;
  onSituation: (next: TaxSituation) => void;
}) {
  const tax = copy.tax;
  const step = route.step === "task" ? "task" : "choose";
  const stepIndex = Math.max(0, TAX_STEPS.indexOf(step));
  const situation = TAX_SITUATIONS.find((item) => item === route.situation) ?? null;
  const task = situation ? tax.tasks[situation] : null;
  const backHref = step === "task"
    ? previewPath({ view: "guide", topic: "steuern", step: "choose", situation: situation ?? undefined })
    : previewPath({ view: "library", topic: "steuern" });
  const nextHref = step === "choose" && situation
    ? previewPath({ view: "guide", topic: "steuern", step: "task", situation })
    : null;

  return (
    <section className={styles.section} aria-labelledby="tax-title">
      <h1 id="tax-title">{tax.title}</h1>
      <p>{tax.concept}</p>
      <p>{tax.distinction}</p>
      <div className={styles.stepHead}>
        <h2>{step === "task" ? tax.stepTask : tax.stepChoose}</h2>
        <p className={styles.stepIndex}>{fillStep(copy.stepPosition, stepIndex + 1, TAX_STEPS.length)}</p>
      </div>
      <fieldset className={styles.panel}>
        <legend>{tax.chooseLegend}</legend>
        <p>{tax.scope}</p>
        <div className={styles.choices}>
          {TAX_SITUATIONS.map((id) => (
            <label className={styles.choice} key={id}>
              <input
                type="radio"
                name="steuer-lage"
                value={id}
                checked={situation === id}
                onChange={() => onSituation(id)}
              />
              <span>
                <strong>{tax.situations[id].action}</strong>
                {tax.situations[id].label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      {step === "task" && situation && task ? (
        <article className={styles.officeCard} data-situation={situation} aria-labelledby="tax-action">
          <div className={styles.officeWhere}>
            <p className={styles.officePlace}>{tax.situations[situation].action}</p>
            <h3 id="tax-action" className={styles.officeName}>{tax.situations[situation].label}</h3>
            <p className={styles.officeNote}>{task.advice}</p>
            <p className={styles.officeNote}>{task.detail}</p>
            <p className={styles.officeNote}>{task.reply}</p>
          </div>
          <hr className={styles.officeDivider} />
          <div className={styles.officeDocs}>
            <ul className={styles.docList}>
              {TAX_TASKS[situation].map((item) => (
                <li key={item.key}>
                  <a className={item.key === "form" ? styles.officialLink : styles.taskLink} href={item.href} rel="noopener noreferrer">
                    {tax.links[item.key].label}
                  </a>
                  <span>{tax.links[item.key].note}</span>
                </li>
              ))}
            </ul>
            <p className={styles.placeSource}>{tax.source}</p>
          </div>
        </article>
      ) : null}
      {step === "task" ? <p className={styles.note}>{tax.walked}</p> : null}
      <div className={styles.actions}>
        <Link className={styles.ghost} href={backHref}>{copy.back}</Link>
        {nextHref ? <Link className={styles.button} href={nextHref}>{copy.next}</Link> : <button className={styles.button} type="button" disabled>{copy.next}</button>}
      </div>
    </section>
  );
}
