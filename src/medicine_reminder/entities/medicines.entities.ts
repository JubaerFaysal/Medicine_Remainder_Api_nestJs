// import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

// @Entity('medicines')
// export class Medicines {
//   @PrimaryGeneratedColumn()
//   id: number;

//   @Column('json')
//   medicineNames: string[];

//   @Column()
//   dosage: string;

//   @Column('json')
//   times: { hour: number; minute: number };

//   @Column()
//   intakeTime: string;

//   @Column({ default: true })
//   isActive: boolean;

//   @Column()
//   createdAt: Date;

//   @Column()
//   endDate: Date;
// }
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('Medicine_reminder')
export class MedicineReminder {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'time' })
  alarm_time: string;

  @Column('simple-array')
  medicine_name: string[];

  @Column()
  duration: number; // duration in days

  @Column({ default: true })
  isActive: boolean;

  @Column({ type: 'date' })
  startDate: Date;

  @Column({ type: 'date' })
  endDate: Date;
}
