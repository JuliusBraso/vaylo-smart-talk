"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { MunicipalityField } from "./MunicipalityField";
import {
  prepareMunicipalities,
  procedureForAgs,
  resolveMunicipality,
  sameMunicipalityName,
  searchMunicipalities,
  type MunicipalityDirectory,
  type MunicipalityHit,
} from "./municipality-search";
import { housingRecord } from "./housing-coverage";
import { SERVICE_EXAMPLES, type ServiceDocumentKey, type ServiceLinkKey } from "./preview-content";
import type { PreviewCopy } from "./preview-copy";
import type { PreviewLocale } from "./preview-locale";
import { fillStep, GUIDE_STEPS, previewPath, type PreviewRoute } from "./preview-route";
import styles from "./de-web-preview.module.css";

function documentCopy(copy: PreviewCopy, key: ServiceDocumentKey) {
  if (key === "confirmation") {
    return { name: copy.confirmationName, detail: copy.confirmationDetail, action: copy.confirmationAction };
  }
  if (key === "representative") {
    return { name: copy.representativeName, detail: copy.representativeDetail, action: copy.representativeAction };
  }
  return { name: copy.registrationName, detail: copy.registrationDetail, action: copy.registrationAction };
}

function linkCopy(copy: PreviewCopy, key: ServiceLinkKey) {
  return copy.links[key];
}

function ExternalIcon() {
  return (
    <svg className={styles.globe} viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path d="M7 17 17 7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function GuideView({
  copy,
  locale,
  route,
  onPlace,
}: {
  copy: PreviewCopy;
  locale: PreviewLocale;
  route: PreviewRoute;
  onPlace: (next: string | null) => void;
}) {
  const [directory, setDirectory] = useState<MunicipalityDirectory | null>(null);
  const [draft, setDraft] = useState<string | null>(null);
  const [selectedAgs, setSelectedAgs] = useState<string | null>(route.place);
  const writtenPlace = useRef<string | null | undefined>(undefined);
  const stepIndex = Math.max(0, GUIDE_STEPS.indexOf(route.step));
  const stepName = route.step === "office" ? copy.stepOffice : copy.stepPlace;
  const selected = directory ? resolveMunicipality(directory, selectedAgs) : null;
  const query = draft ?? selected?.name ?? "";
  const active = selected && sameMunicipalityName(query, selected.name) ? selected : null;
  const procedure = active ? procedureForAgs(active.ags) : null;
  const example = procedure ? SERVICE_EXAMPLES.find((item) => item.id === procedure) : null;
  const arrivalRecord = !example && active ? housingRecord(active.ags, "arrival") : null;
  const district = arrivalRecord?.status === "verified" ? arrivalRecord : null;
  const shown = example ? {
    office: copy.services[example.id].office,
    note: copy.services[example.id].note,
    source: copy.services[example.id].source,
    href: example.href,
    mainLabel: copy.serviceLink,
    links: example.links.map((link) => ({ key: link.key, href: link.href, label: linkCopy(copy, link.key).label, note: linkCopy(copy, link.key).note })),
    documents: example.documents,
    missingFile: example.missingFile,
  } : district ? {
    office: district.office,
    note: district.withheld ?? copy.districtArrival.replace("{title}", district.localName),
    source: copy.districtSource.replace("{title}", district.sourceTitle).replace("{date}", district.checked.split("-").reverse().join(". ")),
    href: district.sourceUrl,
    mainLabel: district.actions.find((action) => action.key === "page")?.label?.[locale] ?? copy.serviceLink,
    links: district.actions.flatMap((action) => {
      if (action.key === "appointment") return [{ key: action.key, href: action.href, label: linkCopy(copy, "appointment").label, note: linkCopy(copy, "appointment").note }];
      if (action.key === "related" && action.label && action.note) return [{ key: action.key, href: action.href, label: action.label[locale], note: action.note[locale] }];
      return [];
    }),
    documents: district.actions.flatMap((action) => action.key === "confirmation" ? [{ key: "confirmation" as const, href: action.href }] : []),
    missingFile: !district.actions.some((action) => action.kind === "pdf"),
  } : null;
  const results = directory ? searchMunicipalities(directory, query) : { matches: [], total: 0 };
  const routeMunicipality = directory ? resolveMunicipality(directory, route.place) : null;
  const placeForUrl = active && route.place && routeMunicipality?.ags === active.ags
    ? route.place
    : active?.ags ?? null;
  const field = (
    <MunicipalityField
      copy={copy}
      query={query}
      matches={results.matches}
      total={results.total}
      ready={directory !== null}
      onQuery={changeQuery}
      onSelect={selectHit}
    />
  );
  const backHref = route.step === "office"
    ? previewPath({ view: "guide", step: "place", place: placeForUrl })
    : previewPath({ view: "library", topic: "wohnen" });
  const nextHref = route.step === "place" && placeForUrl
    ? previewPath({ view: "guide", step: "office", place: placeForUrl })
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

  return (
    <section className={styles.section} aria-labelledby="guide-title">
      <h1 id="guide-title">{copy.situationTitle}</h1>
      <div className={styles.stepHead}>
        <h2>{stepName}</h2>
        <p className={styles.stepIndex}>{fillStep(copy.stepPosition, stepIndex + 1, GUIDE_STEPS.length)}</p>
      </div>
      {route.step === "place" && (
        <fieldset className={styles.panel}>
          <legend>{copy.stepPlace}</legend>
          <p>{copy.exampleScope}</p>
          {field}
        </fieldset>
      )}
      {route.step === "office" && (
        <>
          <div className={styles.panel}>
            <p>{copy.exampleScope}</p>
            {field}
          </div>
          {shown && active ? (
            <>
              <article className={styles.officeCard} data-place={active.ags} aria-labelledby="office-name">
                <div className={styles.officeWhere}>
                  <p className={styles.officePlace}>{active.name}</p>
                  <h3 id="office-name" className={styles.officeName}>{shown.office}</h3>
                  <p className={styles.officeNote}>{shown.note}</p>
                  <div className={styles.officialRow}>
                    <a className={styles.officialLink} href={shown.href} rel="noopener noreferrer">
                      {shown.mainLabel}
                      <ExternalIcon />
                    </a>
                    <p className={styles.serviceLang}>{copy.serviceGerman}</p>
                  </div>
                  {shown.links.map((link) => (
                    <div className={styles.extraLink} key={link.href}>
                      <a className={styles.taskLink} href={link.href} rel="noopener noreferrer">{link.label}</a>
                      <p className={styles.serviceLang}>{link.note}</p>
                    </div>
                  ))}
                </div>
                <hr className={styles.officeDivider} />
                <div className={styles.officeDocs}>
                  <h3>{copy.documentsTitle}</h3>
                  <ul className={styles.docList}>
                    {shown.documents.map((document) => {
                      const text = documentCopy(copy, document.key);
                      return (
                        <li key={document.key}>
                          <strong>{text.name}</strong>
                          <span>{text.detail}</span>
                          {document.href ? (
                            <a className={styles.fileLink} href={document.href} rel="noopener noreferrer">{text.action}</a>
                          ) : null}
                        </li>
                      );
                    })}
                  </ul>
                  {shown.missingFile ? <p className={styles.plainNote}>{copy.noFileNote}</p> : null}
                  {shown.source ? <p className={styles.placeSource}>{shown.source}</p> : null}
                </div>
              </article>
              <p className={styles.note}>{copy.walkedThrough}</p>
            </>
          ) : active ? (
            <p className={styles.note} role="status">{copy.placeNoProcedure.replace("{name}", active.name)}</p>
          ) : query.trim().length < 2 ? (
            <p className={styles.note} role="status">{copy.choosePlaceFirst}</p>
          ) : null}
        </>
      )}
      <div className={styles.actions}>
        <Link className={styles.ghost} href={backHref}>{copy.back}</Link>
        {nextHref ? <Link className={styles.button} href={nextHref}>{copy.next}</Link> : <button className={styles.button} type="button" disabled>{copy.next}</button>}
      </div>
    </section>
  );
}
