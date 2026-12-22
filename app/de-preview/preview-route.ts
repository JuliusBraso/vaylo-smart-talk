import { FAMILY_SITUATIONS, FAMILY_STEPS, type FamilySituation, type FamilyStep } from "./family-procedure";
import { keepsMunicipality, MOVE_SITUATIONS, type MoveSituation, type MoveStep } from "./move-procedure";
import { PENSION_SITUATIONS, PENSION_STEPS, type PensionSituation, type PensionStep } from "./pension-procedure";
import { HEALTH_SITUATIONS, HEALTH_STEPS, type HealthSituation, type HealthStep } from "./health-procedure";
import { TOPIC_IDS, type TopicId } from "./preview-content";
import { TAX_SITUATIONS, TAX_STEPS, type TaxSituation, type TaxStep } from "./tax-procedure";
import { WORK_SITUATIONS, WORK_STEPS, type WorkSituation, type WorkStep } from "./work-procedure";

export const GUIDE_STEPS = ["place", "office"] as const;

export type GuideStep = (typeof GUIDE_STEPS)[number];

export type { FamilySituation, FamilyStep, HealthSituation, HealthStep, MoveSituation, MoveStep, PensionSituation, PensionStep, TaxSituation, TaxStep, WorkSituation, WorkStep };

export type PreviewView = "home" | "library" | "guide" | "assistant";

export type AssistantPanel = "text" | "photo";

export type PreviewRoute = Readonly<{
  view: PreviewView;
  topic: TopicId | null;
  step: GuideStep | WorkStep | TaxStep | HealthStep | FamilyStep | PensionStep | MoveStep;
  place: string | null;
  situation: WorkSituation | TaxSituation | HealthSituation | FamilySituation | PensionSituation | MoveSituation | null;
  panel: AssistantPanel | null;
}>;

const TOPIC_SET = new Set<string>(TOPIC_IDS);

function acceptedPlace(value: string | null): string | null {
  if (value === "berlin" || value === "weiltingen") return value;
  if (value && /^\d{8}$/.test(value)) return value;
  return null;
}

export function previewPath(route: Partial<PreviewRoute> & { view?: PreviewView }): string {
  const params = new URLSearchParams();
  const view = route.view ?? "home";
  if (view !== "home") params.set("view", view);
  if (view === "library" && route.topic) params.set("topic", route.topic);
  if (view === "guide") {
    if (route.topic) params.set("topic", route.topic);
    const choiceTopic = route.topic === "arbeit" || route.topic === "steuern" || route.topic === "gesundheit" || route.topic === "familie" || route.topic === "rente";
    params.set("step", route.step ?? (choiceTopic ? "choose" : "place"));
    if (route.situation) params.set("situation", route.situation);
    if (route.place) params.set("place", route.place);
  }
  if (view === "assistant" && route.panel) params.set("panel", route.panel);
  const query = params.toString();
  return query ? `/de-preview?${query}` : "/de-preview";
}

export function readPreviewRoute(params: Pick<URLSearchParams, "get">): PreviewRoute {
  const viewRaw = params.get("view");
  const view: PreviewView =
    viewRaw === "library" || viewRaw === "guide" || viewRaw === "assistant" ? viewRaw : "home";
  const topicRaw = params.get("topic");
  const topic = topicRaw && TOPIC_SET.has(topicRaw) ? (topicRaw as TopicId) : null;
  const stepRaw = params.get("step");
  const place = acceptedPlace(params.get("place"));
  const panelRaw = params.get("panel");
  const panel: AssistantPanel | null = panelRaw === "text" || panelRaw === "photo" ? panelRaw : null;
  const situationRaw = params.get("situation");
  const situation: WorkSituation | TaxSituation | HealthSituation | FamilySituation | PensionSituation | MoveSituation | null =
    topic === "arbeit" && WORK_SITUATIONS.some((item) => item === situationRaw) ? (situationRaw as WorkSituation)
    : topic === "steuern" && TAX_SITUATIONS.some((item) => item === situationRaw) ? (situationRaw as TaxSituation)
    : topic === "gesundheit" && HEALTH_SITUATIONS.some((item) => item === situationRaw) ? (situationRaw as HealthSituation)
    : topic === "familie" && FAMILY_SITUATIONS.some((item) => item === situationRaw) ? (situationRaw as FamilySituation)
    : topic === "rente" && PENSION_SITUATIONS.some((item) => item === situationRaw) ? (situationRaw as PensionSituation)
    : topic === "wohnen" && MOVE_SITUATIONS.some((item) => item === situationRaw) ? (situationRaw as MoveSituation)
    : null;
  const choiceSteps = topic === "arbeit" ? WORK_STEPS : topic === "steuern" ? TAX_STEPS : topic === "gesundheit" ? HEALTH_STEPS : topic === "familie" ? FAMILY_STEPS : topic === "rente" ? PENSION_STEPS : null;
  let resolvedView = view;
  let step: GuideStep | WorkStep | TaxStep | HealthStep | FamilyStep | PensionStep | MoveStep = choiceSteps
    ? choiceSteps.find((item) => item === stepRaw) ?? "choose"
    : GUIDE_STEPS.find((item) => item === stepRaw) ?? "place";
  if (view === "guide" && stepRaw === "exercise" && topic !== "arbeit" && topic !== "steuern" && topic !== "gesundheit" && topic !== "familie" && topic !== "rente") {
    if (place) step = "office";
    else resolvedView = "library";
  }
  const moveSituation = topic === "wohnen" && MOVE_SITUATIONS.some((item) => item === situation);
  if (view === "guide" && topic === "wohnen" && (moveSituation || stepRaw === "choose")) {
    resolvedView = "guide";
    step = stepRaw === "place" || stepRaw === "office" || stepRaw === "choose" ? stepRaw : "choose";
  }
  return { view: resolvedView, topic, step, place, situation, panel };
}

export function fillStep(template: string, current: number, total: number): string {
  return template.replace("{n}", String(current)).replace("{total}", String(total));
}

export function moveSituationPath(
  current: Readonly<{ step: PreviewRoute["step"]; place: string | null; situation: MoveSituation | null }>,
  next: MoveSituation,
): string {
  const from =
    current.situation === "same" || current.situation === "other" || current.situation === "leave"
      ? current.situation
      : null;
  const place = from && keepsMunicipality(from, next) ? current.place : null;
  const step = current.step === "place" || current.step === "office" ? current.step : "choose";
  return previewPath({
    view: "guide",
    topic: "wohnen",
    step,
    situation: next,
    place: place ?? undefined,
  });
}
