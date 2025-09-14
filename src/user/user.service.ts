import { Injectable } from '@nestjs/common';
import { CreateUserInput } from './dto/create-user.input';
import { UpdateUserInput } from './dto/update-user.input';
 

const db = [
  { id: 1, name: 'John Doe', email: 'shihab@gmail.com', phoneNumber: '1234567890' },
  { id: 2, name: 'Jane Smith', email: 'ha@gmail.com', phoneNumber: '0987654321' },
]

@Injectable()
export class UserService {
/*  create(createUserInput: CreateUserInput) {
    return 'This action adds a new user';
  }*/

  findAll() {
    return { status: 200, data: db, count: db.length };
  }
/*
  findOne(id: number) {
    return `This action returns a #${id} user`;
  }

  update(id: number, updateUserInput: UpdateUserInput) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }*/
}
