import { Module } from "@nestjs/common";
import { FieldsModule } from "../fields/fields.module";
import { FieldUpdatesController } from "./field-updates.controller";
import { FieldUpdatesService } from "./field-updates.service";

@Module({
  imports: [FieldsModule],
  controllers: [FieldUpdatesController],
  providers: [FieldUpdatesService]
})
export class FieldUpdatesModule {}
