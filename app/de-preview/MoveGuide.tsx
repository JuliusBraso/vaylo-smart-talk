"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { MunicipalityField } from "./MunicipalityField";
import {
  prepareMunicipalities,
  resolveMunicipality,
  sameMunicipalityName,
  searchMunicipalities,
  type MunicipalityDirectory,
  type MunicipalityHit,
} from "./municipality-search";
import type { PreviewCopy } from "./preview-copy";
import type { PreviewLocale } from "./preview-locale";
import { fillStep, moveSituationPath, previewPath, type PreviewRoute } from "./preview-route";
import {
  MOVE_LAW,
  MOVE_SITUATIONS,
  MOVE_STEPS,
  moveAct,
  isNamedMoveOffice,
  moveOffice,
  type MoveSituation,
} from "./move-procedure";
import styles from "./de-web-preview.module.css";

function ExternalIcon() {
  return (
    <svg className={styles.globe} viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path d="M7 17 17 7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function MoveGuide({
  copy,
  locale,
  route,
  onSituation: _onSituation,
  onPlace,
}: {
  copy: PreviewCopy;
  locale: PreviewLocale;
  route: PreviewRoute;
  onSituation: (next: MoveSituation) => void;
  onPlace: (next: string | null) => void;
}) {
  const move = copy.move;
  const situation = MOVE_SITUATIONS.find((item) => item === route.situation) ?? null;
  const step: (typeof MOVE_STEPS)[number] = route.step === "place" || route.step === "office" ? route.step : "choose";
  const stepIndex = MOVE_STEPS.indexOf(step);
  const stepName = step === "office" ? move.stepOffice : step === "place" ? move.stepPlace : move.stepChoose;
  const act = situation ? moveAct(situation) : null;
  const [directory, setDirectory] = useState<MunicipalityDirectory | null>(null);
  const [draft, setDraft] = useState<string | null>(null);
  const [selectedAgs, setSelectedAgs] = useState<string | null>(route.place);
  const writtenPlace = useRef<string | null | undefined>(undefined);
  const selected = directory ? resolveMunicipality(directory, selectedAgs) : null;
  const query = draft ?? selected?.name ?? "";
  const active = selected && sameMunicipalityName(query, selected.name) ? selected : null;
  const office = active && situation ? moveOffice(active.ags, situation) : null;
  const results = directory ? searchMunicipalities(directory, query) : { matches: [], total: 0 };
  const routeMunicipality = directory ? resolveMunicipality(directory, route.place) : null;
  const placeForUrl = active && route.place && routeMunicipality?.ags === active.ags
    ? route.place
    : active?.ags ?? null;
  const placeLabel = move.placeLabel[situation === "leave" ? "former" : "next"];
  const field = (
    <MunicipalityField
      copy={copy}
      label={placeLabel}
      query={query}
      matches={results.matches}
      total={results.total}
      ready={directory !== null}
      onQuery={changeQuery}
      onSelect={selectHit}
    />
  );
  const backHref = step === "office"
    ? previewPath({ view: "guide", topic: "wohnen", step: "place", situation: situation ?? undefined, place: placeForUrl ?? undefined })
    : step === "place"
      ? previewPath({ view: "guide", topic: "wohnen", step: "choose", situation: situation ?? undefined })
      : previewPath({ view: "library", topic: "wohnen" });
  const nextHref = step === "choose" && situation
    ? previewPath({ view: "guide", topic: "wohnen", step: "place", situation })
    : step === "place" && situation && placeForUrl
      ? previewPath({ view: "guide", topic: "wohnen", step: "office", situation, place: placeForUrl })
      : null;

  useEffect(() => {
    let cancelled = false;
    import("./municipality-index").then((mod) => {
      if (!cancelled) setDirectory(prepareMunicipalities(mod.MUNICIPALITY_LINES));
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (writtenPlace.current === undefined) {
      writtenPlace.current = route.place;
      return;
    }
    if (writtenPlace.current === route.place) return;
    writtenPlace.current = route.place;
    setDraft(null);
    setSelectedAgs(route.place);
  }, [route.place]);

  useEffect(() => {
    if (!directory || !selectedAgs || resolveMunicipality(directory, selectedAgs)) return;
    writtenPlace.current = null;
    setSelectedAgs(null);
    setDraft(null);
    onPlace(null);
  }, [directory, selectedAgs, onPlace]);

  function publish(next: string | null) {
    writtenPlace.current = next;
    onPlace(next);
  }

  function changeQuery(value: string) {
    setDraft(value);
    if (selected && sameMunicipalityName(value, selected.name)) return;
    setSelectedAgs(null);
    publish(null);
  }

  function selectHit(hit: MunicipalityHit) {
    setDraft(hit.name);
    setSelectedAgs(hit.ags);
    publish(hit.ags);
  }

  const taskDetail = act ? move.tasks[act].detail : null;
  const advice = situation ? move.situations[situation].advice : null;
  const namedOffice = office && isNamedMoveOffice(office.id) ? move.offices[office.id] : null;
  const officeText = namedOffice && act
    ? (situation === "other" && namedOffice.other ? namedOffice.other : namedOffice[act])
    : { office: office?.officeName ?? "", note: office?.withheld ?? (office?.listNote && office.listNote !== "illerSame" && `${office.listNote}Note` in move ? move[`${office.listNote}Note` as keyof typeof move] as string : office?.listNote === "filderstadtLeave" ? move.filderstadtLeaveNote : office?.listNote === "ueberkingenLeave" ? move.ueberkingenLeaveNote : office?.listNote === "pfedelbachSame" ? move.pfedelbachSameNote : office?.listNote === "neckarwestheimSame" ? move.neckarwestheimSameNote : office?.listNote === "steinheimLeave" ? move.steinheimLeaveNote : office?.listNote === "schefflenzLeave" ? move.schefflenzLeaveNote : office?.listNote === "goslarLeave" ? move.goslarLeaveNote : office?.listNote === "mettmannLeave" ? move.mettmannLeaveNote : office?.listNote === "coesfeldSame" ? move.coesfeldSameNote : office?.list ? move.illerSameNote : act === "leave" ? move.districtLeave : move.districtRegister) };

  return (
    <section className={styles.section} aria-labelledby="move-title">
      <h1 id="move-title">{move.title}</h1>
      <p>{move.lead}</p>
      <div className={styles.stepHead}>
        <h2>{stepName}</h2>
        <p className={styles.stepIndex}>{fillStep(copy.stepPosition, stepIndex + 1, MOVE_STEPS.length)}</p>
      </div>
      <fieldset className={styles.panel}>
        <legend>{move.chooseLegend}</legend>
        <div className={styles.choices} role="radiogroup" aria-label={move.chooseLegend}>
          {MOVE_SITUATIONS.map((id) => (
            <Link
              className={styles.choice}
              key={id}
              href={moveSituationPath({ step, place: route.place, situation }, id)}
              role="radio"
              aria-checked={situation === id}
              scroll={false}
            >
              <span>
                <strong>{move.situations[id].label}</strong>
                {move.situations[id].scope}
              </span>
            </Link>
          ))}
        </div>
        <p>{move.exception}</p>
        <p>
          <a className={styles.taskLink} href={MOVE_LAW.several} rel="noopener noreferrer">{move.links.several.label}</a>
        </p>
        <p className={styles.serviceLang}>{move.links.several.note}</p>
      </fieldset>
      {step !== "choose" && situation && advice && taskDetail ? (
        <div className={styles.panel}>
          <p>{advice}</p>
          <p>{taskDetail}</p>
          <p>{move.reply}</p>
          <p>
            <a className={styles.taskLink} href={MOVE_LAW.bmg} rel="noopener noreferrer">{move.links.law.label}</a>
          </p>
          <p className={styles.serviceLang}>{move.links.law.note}</p>
          {field}
        </div>
      ) : null}
      {step !== "choose" && office && active && act ? (
        <article className={styles.officeCard} data-place={active.ags} data-act={act} data-situation={situation} aria-labelledby="move-office">
          <div className={styles.officeWhere}>
            <p className={styles.officePlace}>{active.name}</p>
            <h3 id="move-office" className={styles.officeName}>{officeText.office}</h3>
            <p className={styles.officeNote}>{office.localName}</p>
            <p className={styles.officeNote}>{officeText.note}</p>
            <div className={styles.officialRow}>
              <a className={styles.officialLink} href={office.href} rel="noopener noreferrer" data-act={act}>
                {office.label?.[locale] ?? (office.listNote === "pfedelbachSame" ? move.actions.pfedelbachSame : office.listNote === "neckarwestheimSame" ? move.actions.neckarwestheimSame : office.listNote === "steinheimLeave" ? move.actions.steinheimLeave : office.listNote === "schefflenzLeave" ? move.actions.schefflenzLeave : office.list ? move.actions.list : move.actions[act])}
                <ExternalIcon />
              </a>
              <p className={styles.serviceLang}>{copy.serviceGerman}</p>
            </div>
            {office.extras.map((extra) => (
              <div className={styles.extraLink} key={extra.href}>
                <a
                  className={extra.kind === "pdf" ? styles.fileLink : styles.taskLink}
                  href={extra.href}
                  rel="noopener noreferrer"
                  data-kind={extra.kind}
                >
                  {extra.key === "related" ? extra.label?.[locale] ?? extra.href : move.links[extra.key].label}
                </a>
                <p className={styles.serviceLang}>{extra.key === "related" ? extra.note?.[locale] ?? copy.serviceGerman : move.links[extra.key].note}</p>
              </div>
            ))}
            {office.extras.some((extra) => extra.kind === "pdf") ? null : <p className={styles.plainNote}>{move.noForm}</p>}
          </div>
          <hr className={styles.officeDivider} />
          <div className={styles.officeDocs}>
            <p className={styles.placeSource}>{move.source.replace("{title}", office.sourceTitle ?? office.localName).replace("{date}", (office.checked ?? "").split("-").reverse().join(". "))}</p>
          </div>
        </article>
      ) : null}
      {step !== "choose" && active && situation && !office ? (
        <p className={styles.note} role="status">{move.noLocal.replace("{name}", active.name)}</p>
      ) : null}
      {step !== "choose" && !active && query.trim().length < 2 ? (
        <p className={styles.note} role="status">{copy.choosePlaceFirst}</p>
      ) : null}
      {step !== "choose" && office ? <p className={styles.note}>{move.walked}</p> : null}
      <div className={styles.actions}>
        <Link className={styles.ghost} href={backHref}>{copy.back}</Link>
        {nextHref ? <Link className={styles.button} href={nextHref}>{copy.next}</Link> : <button className={styles.button} type="button" disabled>{copy.next}</button>}
      </div>
    </section>
  );
}
