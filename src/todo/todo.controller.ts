import { Controller, Get, Post, Put, Delete, Body, Param  } from '@nestjs/common';
import { TodoService } from './todo.service';
import { Todo } from './schema/todoSchema';

@Controller('todo-list')
export class TodoController {
  constructor(private readonly todoService: TodoService) {}

  @Get()
  async findAll(): Promise<Todo[]> {
    return this.todoService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<Todo> {
    return this.todoService.findOne(id);
  }

  @Post()
  async create(@Body() data: Partial<Todo>): Promise<Todo> {
    return this.todoService.create(data);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() data: Partial<Todo>): Promise<Todo> {
    return this.todoService.update(id, data);
  }

  @Delete(':id')
  async delete(@Param('id') id: string): Promise<void> {
    return this.todoService.delete(id);
  }
}
