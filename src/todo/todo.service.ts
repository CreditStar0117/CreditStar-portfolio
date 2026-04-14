import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Todo } from './schema/todoSchema';


@Injectable()
export class TodoService {
    constructor(@InjectModel(Todo.name) private readonly todoModel:Model<Todo>){}

    async findAll(): Promise<Todo[]> {
    return this.todoModel.find().exec();
  }

  async findOne(id: string): Promise<Todo> {
    const todo = await this.todoModel.findById(id).exec();
    if (!todo) {
      throw new NotFoundException('ToDo not found');
    }
    return todo;
  }

  async create(data: Partial<Todo>): Promise<Todo> {
    const newToDo = new this.todoModel(data);
    return newToDo.save();
  }

  async update(id: string, data: Partial<Todo>): Promise<Todo> {
    const updatedToDo = await this.todoModel
      .findByIdAndUpdate(id, data, { new: true })
      .exec();
    if (!updatedToDo) {
      throw new NotFoundException('ToDo not found');
    }
    return updatedToDo;
  }

  async delete(id: string): Promise<void> {
    const result = await this.todoModel.findByIdAndDelete(id).exec();
    if (!result) {
      throw new NotFoundException('ToDo not found');
    }
  }
}
