import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Todo } from './entities/todo.entity';

@Injectable()
export class TodosService {
  constructor(
    @InjectRepository(Todo)
    private readonly todoRepo: Repository<Todo>,
  ) {}

  findAll() {
    return this.todoRepo.find();
  }

  async findOne(id: number) {
    const todo = await this.todoRepo.findOne({ where: { id } });
    if (!todo) throw new NotFoundException('Todo not found');
    return todo;
  }

  create(title: string, description?: string) {
    const todo = this.todoRepo.create({ title, description });
    return this.todoRepo.save(todo);
  }

  async update(id: number, attrs: Partial<Todo>) {
    const todo = await this.findOne(id);
    Object.assign(todo, attrs);
    return this.todoRepo.save(todo);
  }

  async remove(id: number) {
    const todo = await this.findOne(id);
    return this.todoRepo.remove(todo);
  }
}
