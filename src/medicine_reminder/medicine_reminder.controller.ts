import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { CreateMedicineReminderDto } from './dto/create.medicine.dto';
import { UpdateMedicineReminderDto } from './dto/update.medicine.dto';
import { MedicineReminderService } from './medicine_reminder.service';

@Controller('medicine-reminder')
export class MedicineReminderController {
  constructor(private readonly service: MedicineReminderService) {}
  @Get('/hello')
  helloMedicine(): string {
    return 'Hello from Medicine Reminder!';
  }

  @Post()
  createMedicine(@Body() dto: CreateMedicineReminderDto) {
    return this.service.createMedicine(dto);
  }

  @Patch(':id')
  UpdateMedicineDto(
    @Param('id') id: string,
    @Body() dto: UpdateMedicineReminderDto,
  ) {
    return this.service.update(+id, dto);
  }

  @Delete(':id')
  deleteMedicine(@Param('id') id: string) {
    return this.service.remove(+id);
  }

  @Get()
  getAllMedicines() {
    return this.service.findAll();
  }
}
