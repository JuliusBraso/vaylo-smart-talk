"use client";

import { useEffect, useState, type MouseEvent } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useT } from "@/lib/i18n/useT";
import mark from "./assets/mark.png";
import book from "./assets/book.png";
import folder from "./assets/folder.png";
import { LanguageSwitch } from "./LanguageSwitch";
import { PLAN_IDS, TOPIC_IDS, type TopicId } from "./preview-content";
import { PREVIEW_COPY, type PreviewCopy } from "./preview-copy";
import { previewLocaleFrom } from "./preview-locale";
import { moveSituationPath, previewPath, readPreviewRoute, type PreviewRoute } from "./preview-route";
import FamilyGuide from "./FamilyGuide";
import MoveGuide from "./MoveGuide";
import type { MoveSituation } from "./move-procedure";
import PensionGuide from "./PensionGuide";
import type { PensionSituation } from "./pension-procedure";
import type { FamilySituation } from "./family-procedure";
import HealthGuide from "./HealthGuide";
import type { HealthSituation } from "./health-procedure";
import TaxGuide from "./TaxGuide";
import type { TaxSituation } from "./tax-procedure";
import WorkGuide from "./WorkGuide";
import type { WorkSituation } from "./work-procedure";
import styles from "./de-web-preview.module.css";

const Guide = dynamic(() => import("./GuideView"), { ssr: false });

function HouseIcon() {
  return (
    <svg className={styles.globe} viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path d="M4 11.5 12 4l8 7.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M7 10.5V20h10v-9.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    </svg>
  );
}

export function DeWebPreview() {
  const params = useSearchParams();
  const router = useRouter();
  const route = readPreviewRoute(params);
  const { locale: appLocale, setLocale } = useT();
  const locale = previewLocaleFrom(appLocale);
  const copy = PREVIEW_COPY[locale];
  const [loginClosed, setLoginClosed] = useState(true);

  useEffect(() => {
    if (params.get("view") !== "guide" || params.get("step") !== "exercise") return;
    router.replace(previewPath({
      view: route.view,
      topic: route.topic,
      step: route.step,
      place: route.place,
      situation: route.situation,
      panel: route.panel,
    }));
  }, [params, router, route.view, route.topic, route.step, route.place, route.situation, route.panel]);

  function choosePlace(next: string | null) {
    router.replace(previewPath({
      view: "guide",
      topic: route.topic,
      step: route.step,
      place: next ?? undefined,
      situation: route.situation,
    }));
  }

  function chooseSituation(next: WorkSituation) {
    router.replace(previewPath({ view: "guide", topic: "arbeit", step: route.step, situation: next }));
  }

  function chooseTaxSituation(next: TaxSituation) {
    router.replace(previewPath({ view: "guide", topic: "steuern", step: route.step, situation: next }));
  }

  function chooseHealthSituation(next: HealthSituation) {
    router.replace(previewPath({ view: "guide", topic: "gesundheit", step: route.step, situation: next }));
  }

  function chooseFamilySituation(next: FamilySituation) {
    router.replace(previewPath({ view: "guide", topic: "familie", step: route.step, situation: next }));
  }

  function choosePensionSituation(next: PensionSituation) {
    router.replace(previewPath({ view: "guide", topic: "rente", step: route.step, situation: next }));
  }

  function chooseMoveSituation(next: MoveSituation) {
    router.replace(moveSituationPath({
      step: route.step,
      place: route.place,
      situation: route.situation === "same" || route.situation === "other" || route.situation === "leave"
        ? route.situation
        : null,
    }, next));
  }

  function goHome(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    const cleanHome = route.view === "home" && window.location.search === "" && window.location.hash === "";
    if (cleanHome) {
      window.scrollTo(0, 0);
      return;
    }
    router.push(previewPath({ view: "home" }));
  }

  return (
    <div className={`${styles.page} de-web-preview`} lang={locale} data-view={route.view}>
      <style>{`
        body:has(.de-web-preview) .app-sidebar { display: none !important; }
        body:has(.de-web-preview) .app-shell { display: block; background: #fef8ef; }
        body:has(.de-web-preview) .app-main { background: #fef8ef; }
      `}</style>
      <div className={styles.frame}>
        <header className={styles.header}>
          <div className={styles.brandGroup}>
            <Link className={styles.brand} href={previewPath({ view: "home" })} onClick={goHome}>
              <img src={mark.src} alt="" width={48} height={48} />
              Birello
            </Link>
            <nav aria-label={copy.nav.label}>
              <Link className={styles.homeLink} href={previewPath({ view: "home" })} onClick={goHome}>
                <HouseIcon />
                {copy.home}
              </Link>
            </nav>
          </div>
          <div className={styles.headerTools}>
            <LanguageSwitch
              locale={locale}
              label={copy.languageControl}
              listLabel={copy.languageList}
              onChange={setLocale}
            />
            <button className={styles.login} type="button" aria-expanded={!loginClosed} onClick={() => setLoginClosed((closed) => !closed)}>
              {copy.login}
            </button>
          </div>
        </header>
        {!loginClosed && (
          <p className={styles.unavailable} role="status">{copy.loginUnavailable}</p>
        )}
        {route.view === "home" && <Home copy={copy} />}
        {route.view === "library" && <Library copy={copy} topic={route.topic} />}
        {route.view === "guide" && route.topic === "arbeit" && <WorkGuide copy={copy} route={route} onSituation={chooseSituation} />}
        {route.view === "guide" && route.topic === "steuern" && <TaxGuide copy={copy} route={route} onSituation={chooseTaxSituation} />}
        {route.view === "guide" && route.topic === "gesundheit" && <HealthGuide copy={copy} route={route} onSituation={chooseHealthSituation} />}
        {route.view === "guide" && route.topic === "familie" && <FamilyGuide copy={copy} route={route} onSituation={chooseFamilySituation} />}
        {route.view === "guide" && route.topic === "rente" && <PensionGuide copy={copy} route={route} onSituation={choosePensionSituation} />}
        {route.view === "guide" && route.topic === "wohnen" && (route.situation === "same" || route.situation === "other" || route.situation === "leave" || route.step === "choose") && (
          <MoveGuide copy={copy} locale={locale} route={route} onSituation={chooseMoveSituation} onPlace={choosePlace} />
        )}
        {route.view === "guide" && route.topic !== "arbeit" && route.topic !== "steuern" && route.topic !== "gesundheit" && route.topic !== "familie" && route.topic !== "rente" && !(route.topic === "wohnen" && (route.situation === "same" || route.situation === "other" || route.situation === "leave" || route.step === "choose")) && <Guide copy={copy} locale={locale} route={route} onPlace={choosePlace} />}
        {route.view === "assistant" && <Assistant copy={copy} route={route} />}
      </div>
    </div>
  );
}

function Home({ copy }: { copy: PreviewCopy }) {
  return (
    <>
      <section className={styles.hero} id="anfang">
        <h1>{copy.heroTitle}</h1>
        <p>{copy.heroLead}</p>
      </section>
      <div className={styles.cards}>
        <article className={`${styles.card} ${styles.learn}`}>
          <div>
            <h2>{copy.guideTitle}</h2>
            <p>{copy.guideText}</p>
            <Link className={styles.ghost} href={previewPath({ view: "library" })}>{copy.guideAction}</Link>
          </div>
          <img src={book.src} alt={copy.bookAlt} />
        </article>
        <article className={`${styles.card} ${styles.help}`}>
          <div>
            <h2>{copy.assistantTitle}</h2>
            <p>{copy.assistantText}</p>
            <Link className={styles.button} href={previewPath({ view: "assistant" })}>{copy.assistantAction}</Link>
          </div>
          <img src={folder.src} alt={copy.folderAlt} />
        </article>
      </div>
      <section className={styles.section} id="preise" aria-labelledby="preise-title">
        <PriceBand copy={copy} />
      </section>
    </>
  );
}

function PriceBand({ copy }: { copy: PreviewCopy }) {
  return (
    <div className={styles.planBand}>
      <div>
        <h2 id="preise-title">{copy.planTitle}</h2>
        <p>{copy.planIncludes}</p>
        <p>{copy.planOpen}</p>
        <p>{copy.planNotice}</p>
        <Link className={styles.ghost} href={previewPath({ view: "library" })}>{copy.guideAction}</Link>
      </div>
      <div className={styles.plans}>
        {PLAN_IDS.map((id) => (
          <article className={styles.plan} key={id}>
            <p className={styles.price}>{copy.plans[id].price}</p>
            <p>{copy.plans[id].cadence}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

function Library({ copy, topic }: { copy: PreviewCopy; topic: TopicId | null }) {
  const showHousing = topic === null || topic === "wohnen";
  const showWork = topic === "arbeit";
  const showTax = topic === "steuern";
  const showHealth = topic === "gesundheit";
  const showFamily = topic === "familie";
  const showPension = topic === "rente";
  return (
    <section className={styles.section} aria-labelledby="library-title">
      <h1 id="library-title">{copy.nav.library}</h1>
      <p className={styles.note}>{copy.libraryLead}</p>
      <div className={styles.topics} role="navigation" aria-label={copy.topicsLabel}>
        {TOPIC_IDS.map((id) => (
          <Link
            key={id}
            className={styles.topic}
            href={previewPath({ view: "library", topic: id })}
            aria-current={topic === id ? "page" : undefined}
          >
            {copy.topics[id].title}
          </Link>
        ))}
      </div>
      <div className={styles.topicPanel}>
        {topic && (
          <>
            <h2>{copy.topics[topic].title}</h2>
            <p>{copy.topics[topic].summary}</p>
          </>
        )}
        {showHousing ? (
          <article className={styles.service}>
            <h3>{copy.situationTitle}</h3>
            <p>{copy.situationLead}</p>
            <div className={styles.actions}>
              <Link className={styles.button} href={previewPath({ view: "guide", step: "place" })}>{copy.startGuide}</Link>
            </div>
          </article>
        ) : null}
        {showHousing ? (
          <article className={styles.service}>
            <h3>{copy.move.title}</h3>
            <p>{copy.move.lead}</p>
            <div className={styles.actions}>
              <Link className={styles.button} href={previewPath({ view: "guide", topic: "wohnen", step: "choose" })}>{copy.startGuide}</Link>
            </div>
          </article>
        ) : null}
        {showWork ? (
          <article className={styles.service}>
            <h3>{copy.work.title}</h3>
            <p>{copy.work.lead}</p>
            <div className={styles.actions}>
              <Link className={styles.button} href={previewPath({ view: "guide", topic: "arbeit", step: "choose" })}>{copy.startGuide}</Link>
            </div>
          </article>
        ) : null}
        {showTax ? (
          <article className={styles.service}>
            <h3>{copy.tax.title}</h3>
            <p>{copy.tax.lead}</p>
            <div className={styles.actions}>
              <Link className={styles.button} href={previewPath({ view: "guide", topic: "steuern", step: "choose" })}>{copy.startGuide}</Link>
            </div>
          </article>
        ) : null}
        {showHealth ? (
          <article className={styles.service}>
            <h3>{copy.health.title}</h3>
            <p>{copy.health.lead}</p>
            <div className={styles.actions}>
              <Link className={styles.button} href={previewPath({ view: "guide", topic: "gesundheit", step: "choose" })}>{copy.startGuide}</Link>
            </div>
          </article>
        ) : null}
        {showFamily ? (
          <article className={styles.service}>
            <h3>{copy.family.title}</h3>
            <p>{copy.family.lead}</p>
            <div className={styles.actions}>
              <Link className={styles.button} href={previewPath({ view: "guide", topic: "familie", step: "choose" })}>{copy.startGuide}</Link>
            </div>
          </article>
        ) : null}
        {showPension ? (
          <article className={styles.service}>
            <h3>{copy.pension.title}</h3>
            <p>{copy.pension.lead}</p>
            <div className={styles.actions}>
              <Link className={styles.button} href={previewPath({ view: "guide", topic: "rente", step: "choose" })}>{copy.startGuide}</Link>
            </div>
          </article>
        ) : null}
        {!showHousing && !showWork && !showTax && !showHealth && !showFamily && !showPension ? <p>{copy.topicMore}</p> : null}
      </div>
    </section>
  );
}

function Assistant({ copy, route }: { copy: PreviewCopy; route: PreviewRoute }) {
  return (
    <section className={styles.section} aria-labelledby="assistant-title">
      <h1 id="assistant-title">{copy.assistantTitle}</h1>
      <p className={styles.note}>{copy.assistantLead}</p>
      {route.panel === null && (
        <div className={styles.assistantChoices}>
          <Link className={styles.assistantChoice} href="/smart-talk">
            <strong>{copy.ask}</strong>
            <span>{copy.askChoiceText}</span>
          </Link>
          <Link className={styles.assistantChoice} href={previewPath({ view: "assistant", panel: "text" })}>
            <strong>{copy.explainText}</strong>
            <span>{copy.textChoiceText}</span>
          </Link>
          <Link className={styles.assistantChoice} href={previewPath({ view: "assistant", panel: "photo" })}>
            <strong>{copy.explainPhoto}</strong>
            <span>{copy.photoChoiceText}</span>
          </Link>
        </div>
      )}
      {route.panel !== null && (
        <>
          <p><Link href={previewPath({ view: "assistant" })}>{copy.back}</Link></p>
          <h2>{route.panel === "text" ? copy.explainText : copy.explainPhoto}</h2>
          <p className={styles.unavailable} role="status">{copy.explainStatus}</p>
          <p className={styles.fictional}>{copy.explainSample}</p>
          <div className={styles.actions}>
            <button className={styles.ghost} type="button" disabled>{copy.explainText}</button>
            <button className={styles.ghost} type="button" disabled>{copy.explainPhoto}</button>
          </div>
        </>
      )}
    </section>
  );
}
