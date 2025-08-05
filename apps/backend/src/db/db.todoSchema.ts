import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import { TodoStatus } from '@repo/enums/status-enum';
export type todoDocument = HydratedDocument<Todo>;
@Schema()
export class Todo {
  @Prop()
  title: string;

  @Prop()
  description: string;

  @Prop({
    type: String,
    enum: TodoStatus,
    default: TodoStatus.NOT_STARTED,
  })
  done: TodoStatus;
}

export const todoSchema = SchemaFactory.createForClass(Todo);
