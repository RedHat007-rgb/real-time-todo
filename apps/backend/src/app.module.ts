import { Module } from '@nestjs/common';
import { DbModule } from './db/db.module';
import { ConfigModule } from '@nestjs/config';
import { TodoModule } from './todo/todo.module';

@Module({
  imports: [DbModule, ConfigModule.forRoot(), TodoModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
