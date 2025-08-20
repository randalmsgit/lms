import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Message } from '../discussions/message.entity';
import { Progress } from '../progress/progress.entity';


@Entity()
export class User {
    @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column({ default: 'student' })
  role: 'admin' | 'instructor' | 'student';

  @OneToMany(() => Progress, progress => progress.user)
progress: Progress[];

@OneToMany(() => Message, message => message.author)
messages: Message[];
}