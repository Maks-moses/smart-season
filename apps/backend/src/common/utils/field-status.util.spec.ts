import { FieldStage } from "../enums/field-stage.enum";
import { FieldStatus } from "../enums/field-status.enum";
import { computeFieldStatus } from "./field-status.util";

describe("computeFieldStatus", () => {
  const now = new Date("2026-04-23T09:00:00.000Z");

  it("returns completed when the field is harvested", () => {
    expect(
      computeFieldStatus(
        {
          currentStage: FieldStage.HARVESTED,
          expectedHarvestDate: new Date("2026-04-01T00:00:00.000Z"),
          lastActivityAt: new Date("2026-04-20T00:00:00.000Z")
        },
        now
      )
    ).toBe(FieldStatus.COMPLETED);
  });

  it("returns at risk when the expected harvest date is in the past", () => {
    expect(
      computeFieldStatus(
        {
          currentStage: FieldStage.GROWING,
          expectedHarvestDate: new Date("2026-04-22T00:00:00.000Z"),
          lastActivityAt: new Date("2026-04-22T00:00:00.000Z")
        },
        now
      )
    ).toBe(FieldStatus.AT_RISK);
  });

  it("returns at risk when the field has been inactive for more than seven days", () => {
    expect(
      computeFieldStatus(
        {
          currentStage: FieldStage.GROWING,
          expectedHarvestDate: new Date("2026-05-01T00:00:00.000Z"),
          lastActivityAt: new Date("2026-04-14T08:59:59.000Z")
        },
        now
      )
    ).toBe(FieldStatus.AT_RISK);
  });

  it("returns active when the field is on track and recent", () => {
    expect(
      computeFieldStatus(
        {
          currentStage: FieldStage.READY,
          expectedHarvestDate: new Date("2026-04-25T00:00:00.000Z"),
          lastActivityAt: new Date("2026-04-20T00:00:00.000Z")
        },
        now
      )
    ).toBe(FieldStatus.ACTIVE);
  });
});
