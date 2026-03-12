import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StudentModule } from './student/student.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5433,
      username: 'postgres',
      password: '5433',
      database: 'studentsdb',
      autoLoadEntities: true,
      synchronize: true,
    }),

    StudentModule,
  ],
})
export class AppModule {}
