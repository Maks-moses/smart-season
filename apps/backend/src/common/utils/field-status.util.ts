import { FieldStage } from "../enums/field-stage.enum";
import { FieldStatus } from "../enums/field-status.enum";

interface StatusInput {
  currentStage: FieldStage;
  expectedHarvestDate: Date;
  lastActivityAt: Date;
}

const ONE_DAY_IN_MS = 24 * 60 * 60 * 1000;
const INACTIVITY_DAYS_LIMIT = 7;

function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function computeFieldStatus(
  field: StatusInput,
  now: Date = new Date()
): FieldStatus {
  if (field.currentStage === FieldStage.HARVESTED) {
    return FieldStatus.COMPLETED;
  }

  const today = startOfDay(now);
  const isPastExpectedHarvestDate = field.expectedHarvestDate.getTime() < today.getTime();
  const inactivityWindow = now.getTime() - field.lastActivityAt.getTime();
  const isInactive = inactivityWindow > INACTIVITY_DAYS_LIMIT * ONE_DAY_IN_MS;

  if (isPastExpectedHarvestDate || isInactive) {
    return FieldStatus.AT_RISK;
  }

  return FieldStatus.ACTIVE;
}
