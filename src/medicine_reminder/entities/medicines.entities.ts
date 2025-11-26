import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('medicines')
export class Medicines {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('json')
  medicineNames: string[];

  @Column()
  dosage: string;

  @Column()
  frequency: string;

  @Column('json')
  times: { hour: number; minute: number }[];

  @Column()
  intakeTime: string;

  @Column({ default: true })
  isActive: boolean;

  @Column()
  createdAt: Date;

  @Column()
  endDate: Date;
}
