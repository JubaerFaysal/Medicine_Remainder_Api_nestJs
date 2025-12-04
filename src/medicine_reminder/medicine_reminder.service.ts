import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateMedicineReminderDto } from './dto/create.medicine.dto';
import { UpdateMedicineReminderDto } from './dto/update.medicine.dto';
import { MedicineReminder } from './entities/medicines.entities';

@Injectable()
export class MedicineReminderService {
  constructor(
    @InjectRepository(MedicineReminder)
    private repo: Repository<MedicineReminder>,
  ) {}

  createMedicine(medicineData: CreateMedicineReminderDto) {
    const newMedicine = this.repo.create(medicineData);
    return this.repo.save(newMedicine);
  }

  update(id: number, dto: UpdateMedicineReminderDto) {
    return this.repo.update(id, dto);
  }

  remove(id: number) {
    return this.repo.delete(id);
  }

  findAll() {
    return this.repo.find();
  }
}
