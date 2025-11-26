import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateMedicineDto } from './dto/create.medicine.dto';
import { UpdateMedicineDto } from './dto/update.medicine.dto';
import { Medicines } from './entities/medicines.entities';

@Injectable()
export class MedicineReminderService {
  constructor(
    @InjectRepository(Medicines) private repo: Repository<Medicines>,
  ) {}

  createMedicine(medicineData: CreateMedicineDto) {
    const newMedicine = this.repo.create(medicineData);
    return this.repo.save(newMedicine);
  }

  update(id: number, dto: UpdateMedicineDto) {
    return this.repo.update(id, dto);
  }

  remove(id: number) {
    return this.repo.delete(id);
  }

  findAll() {
    return this.repo.find();
  }
}
