import { Module } from '@nestjs/common';
import { MedicineReminderController } from './medicine_reminder.controller';

@Module({
  controllers: [MedicineReminderController],
})
export class MedicineReminderModule {}
