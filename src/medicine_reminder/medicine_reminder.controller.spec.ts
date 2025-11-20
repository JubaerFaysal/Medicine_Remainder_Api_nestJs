import { Test, TestingModule } from '@nestjs/testing';
import { MedicineReminderController } from './medicine_reminder.controller';

describe('MedicineReminderController', () => {
  let controller: MedicineReminderController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MedicineReminderController],
    }).compile();

    controller = module.get<MedicineReminderController>(
      MedicineReminderController,
    );
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
