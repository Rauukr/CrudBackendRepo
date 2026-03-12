import {
  Controller,
  Get,
  Post,
  Body,
  Put,
  Delete,
  Param,
} from '@nestjs/common';

import { StudentService } from './student.service';

@Controller('students')
export class StudentController {
  constructor(private studentService: StudentService) {}

  @Post()
  create(@Body() body) {
    return this.studentService.create(body);
  }

  @Get()
  findAll() {
    return this.studentService.findAll();
  }

  @Put(':id')
  update(@Param('id') id: number, @Body() body) {
    return this.studentService.update(id, body);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.studentService.delete(id);
  }
}
