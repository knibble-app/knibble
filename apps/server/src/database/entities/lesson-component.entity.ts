import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Lesson } from './lesson.entity';
import { ComponentType } from '../enums';

/**
 * Represents a single component within a lesson
 * Components are the building blocks of lessons (text, code, tips, etc.)
 */
@Entity('lesson_components')
export class LessonComponent {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'lesson_id' })
  lessonId: string;

  @Column()
  idx: number;

  @Column({
    type: 'enum',
    enum: ComponentType,
  })
  type: ComponentType;

  @Column({ type: 'jsonb' })
  data: Record<string, any>;

  @Column({ default: false })
  completed: boolean;

  @ManyToOne(() => Lesson, (lesson) => lesson.components)
  @JoinColumn({ name: 'lesson_id' })
  lesson: Lesson;
}
