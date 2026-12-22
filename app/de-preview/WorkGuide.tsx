"use client";

import Link from "next/link";
import { fillStep, previewPath, type PreviewRoute } from "./preview-route";
import type { PreviewCopy } from "./preview-copy";
import { WORK_SITUATIONS, WORK_STEPS, WORK_TASKS, type WorkSituation } from "./work-procedure";
import styles from "./de-web-preview.module.css";

export default function WorkGuide({
  copy,
  route,
  onSituation,
}: {
  copy: PreviewCopy;
  route: PreviewRoute;
  onSituation: (next: WorkSituation) => void;
}) {
  const work = copy.work;
  const step = route.step === "task" ? "task" : "choose";
  const stepIndex = Math.max(0, WORK_STEPS.indexOf(step));
  const situation = WORK_SITUATIONS.find((item) => item === route.situation) ?? null;
  const task = situation ? work.tasks[situation] : null;
  const backHref = step === "task"
    ? previewPath({ view: "guide", topic: "arbeit", step: "choose", situation: situation ?? undefined })
    : previewPath({ view: "library", topic: "arbeit" });
  const nextHref = step === "choose" && situation
    ? previewPath({ view: "guide", topic: "arbeit", step: "task", situation })
    : null;

  return (
    <section className={styles.section} aria-labelledby="work-title">
      <h1 id="work-title">{work.title}</h1>
      <div className={styles.stepHead}>
        <h2>{step === "task" ? work.stepTask : work.stepChoose}</h2>
        <p className={styles.stepIndex}>{fillStep(copy.stepPosition, stepIndex + 1, WORK_STEPS.length)}</p>
      </div>
      <fieldset className={styles.panel}>
        <legend>{work.chooseLegend}</legend>
        <p>{work.scope}</p>
        <div className={styles.choices}>
          {WORK_SITUATIONS.map((id) => (
            <label className={styles.choice} key={id}>
              <input
                type="radio"
                name="arbeit-lage"
                value={id}
                checked={situation === id}
                onChange={() => onSituation(id)}
              />
              <span>
                <strong>{work.situations[id].action}</strong>
                {work.situations[id].label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      {step === "task" && situation && task ? (
        <article className={styles.officeCard} data-situation={situation} aria-labelledby="work-action">
          <div className={styles.officeWhere}>
            <p className={styles.officePlace}>{work.situations[situation].action}</p>
            <h3 id="work-action" className={styles.officeName}>{work.situations[situation].label}</h3>
            <p className={styles.officeNote}>{task.who}</p>
            <p className={styles.officeNote}>{task.does}</p>
            <p className={styles.officeNote}>{task.deadline}</p>
          </div>
          <hr className={styles.officeDivider} />
          <div className={styles.officeDocs}>
            <ul className={styles.docList}>
              {WORK_TASKS[situation].map((link) => (
                <li key={link.key}>
                  {link.login ? <p className={styles.plainNote}>{work.loginNote}</p> : null}
                  <a className={link.login ? styles.officialLink : styles.taskLink} href={link.href} rel="noopener noreferrer">
                    {work.links[link.key].label}
                  </a>
                  <span>{work.links[link.key].note}</span>
                </li>
              ))}
            </ul>
            <p className={styles.placeSource}>{work.source}</p>
          </div>
        </article>
      ) : null}
      {step === "task" ? <p className={styles.note}>{work.walked}</p> : null}
      <div className={styles.actions}>
        <Link className={styles.ghost} href={backHref}>{copy.back}</Link>
        {nextHref ? <Link className={styles.button} href={nextHref}>{copy.next}</Link> : <button className={styles.button} type="button" disabled>{copy.next}</button>}
      </div>
    </section>
  );
}
