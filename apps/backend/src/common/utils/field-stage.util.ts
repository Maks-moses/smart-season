import { FieldStage } from "../enums/field-stage.enum";

const FIELD_STAGE_SEQUENCE: FieldStage[] = [
  FieldStage.PLANTED,
  FieldStage.GROWING,
  FieldStage.READY,
  FieldStage.HARVESTED
];

export function getFieldStageIndex(stage: FieldStage): number {
  return FIELD_STAGE_SEQUENCE.indexOf(stage);
}

export function isStageRegression(
  currentStage: FieldStage,
  nextStage: FieldStage
): boolean {
  return getFieldStageIndex(nextStage) < getFieldStageIndex(currentStage);
}
