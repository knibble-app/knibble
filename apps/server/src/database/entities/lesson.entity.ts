import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { Course } from './course.entity';
import { LessonComponent } from './lesson-component.entity';
import { BiteStatus } from '../enums';

/**
 * Represents a single lesson (bite) within a course
 * Each lesson contains multiple components that make up the learning content
 */
@Entity('lessons')
export class Lesson {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'course_id' })
  courseId: string;

  @Column()
  idx: number;

  @Column({ nullable: true })
  title: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ type: 'text', nullable: true })
  prompt: string;

  @Column({ type: 'jsonb', nullable: true })
  content: Record<string, any>;

  @Column({
    type: 'enum',
    enum: BiteStatus,
    default: BiteStatus.PENDING,
  })
  status: BiteStatus;

  @Column({ name: 'generated_at', nullable: true })
  generatedAt: Date;

  @Column({ name: 'completed_at', nullable: true })
  completedAt: Date;

  @ManyToOne(() => Course, (course) => course.lessons)
  @JoinColumn({ name: 'course_id' })
  course: Course;

  @OneToMany(() => LessonComponent, (component) => component.lesson)
  components: LessonComponent[];
}
