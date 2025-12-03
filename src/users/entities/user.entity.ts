import { Entity, ObjectIdColumn, Column, BeforeInsert } from 'typeorm';

@Entity('users')
export class User {

  @ObjectIdColumn()
  id: string;   // Clé primaire MongoDB

  @Column()
  email: string;

  @Column()
  password: string;

  @Column({ default: false })
  active: boolean;

  @BeforeInsert()
  setActiveFalse() {
    this.active = false;
  }
}
