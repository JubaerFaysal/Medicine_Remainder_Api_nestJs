import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Medicines } from './entities/medicines.entities';
import { MedicineReminderController } from './medicine_reminder.controller';
import { MedicineReminderService } from './medicine_reminder.service';

@Module({
  imports: [TypeOrmModule.forFeature([Medicines])],
  controllers: [MedicineReminderController],
  providers: [MedicineReminderService],
})
export class MedicineReminderModule {}
