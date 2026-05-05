import {
  meta as heartRateMeta,
  Content as HeartRateContent,
} from "./heart-rate-rn-migration";
import {
  meta as cicdMeta,
  Content as CicdContent,
} from "./cicd-pipeline-rebuild";
import {
  meta as componentLibMeta,
  Content as ComponentLibContent,
} from "./component-library-3-squads";

export type CaseStudyMeta = typeof heartRateMeta;

export const caseStudies = [
  { meta: heartRateMeta, Content: HeartRateContent },
  { meta: cicdMeta, Content: CicdContent },
  { meta: componentLibMeta, Content: ComponentLibContent },
] as const;

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.meta.slug === slug);
}

export const caseStudySlugs = caseStudies.map((c) => c.meta.slug);
