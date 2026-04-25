import { Module } from "@nestjs/common";
import { UsersModule } from "../users/users.module";
import { FieldsController } from "./fields.controller";
import { FieldsService } from "./fields.service";

@Module({
  imports: [UsersModule],
  controllers: [FieldsController],
  providers: [FieldsService],
  exports: [FieldsService]
})
export class FieldsModule {}
