// export class UpdateMedicineDto {
//   medicineNames?: string[];
//   dosage?: string;
//   frequency?: string;
//   times?: { hour: number; minute: number };
//   intakeTime?: string;
//   isActive?: boolean;
//   createdAt?: string;
//   endDate?: string;
// }

import { PartialType } from '@nestjs/mapped-types';
import { CreateMedicineReminderDto } from './create.medicine.dto';

// eslint-disable-next-line @typescript-eslint/no-unsafe-call
export class UpdateMedicineReminderDto extends PartialType(
  CreateMedicineReminderDto,
) {}
