import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument } from 'mongoose';
import { Todo } from './db.todoSchema';

export type userDocument = HydratedDocument<User>;
@Schema()
export class User {
  @Prop()
  firstname: string;

  @Prop()
  lastname: string;

  @Prop()
  email: string;

  @Prop()
  number: string;

  @Prop()
  password: string;
  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Todo',
  })
  todos: Todo[];
}

export const userSchema = SchemaFactory.createForClass(User);
