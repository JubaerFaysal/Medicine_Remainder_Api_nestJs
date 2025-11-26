export class UpdateMedicineDto {
  medicineNames?: string[];
  dosage?: string;
  frequency?: string;
  times?: { hour: number; minute: number }[];
  intakeTime?: string;
  isActive?: boolean;
  createdAt?: string;
  endDate?: string;
}
