import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  OneToMany,
} from 'typeorm';
import { Task } from '../tasks/task.entity';

@Entity('users') // maps to "users" table in postgres
export class User {
  @PrimaryGeneratedColumn('uuid') // auto-generated UUID as primary key
  id!: string;

  @Column({ unique: true }) // unique constraint on email
  email!: string;

  @Column()
  password!: string; // will store the HASHED password

  @CreateDateColumn()
  createdAt!: Date;

  @OneToMany(() => Task, (task) => task.user) // one user → many tasks
  tasks!: Task[];
}
