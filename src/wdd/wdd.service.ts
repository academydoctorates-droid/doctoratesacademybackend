import { Injectable } from '@nestjs/common';
import { CreateWddDto } from './dto/create-wdd.dto';
import { UpdateWddDto } from './dto/update-wdd.dto';

@Injectable()
export class WddService {
  create(createWddDto: CreateWddDto) {
    return 'This action adds a new wdd';
  }

  findAll() {
    return `This action returns all wdd`;
  }

  findOne(id: number) {
    return `This action returns a #${id} wdd`;
  }

  update(id: number, updateWddDto: UpdateWddDto) {
    return `This action updates a #${id} wdd`;
  }

  remove(id: number) {
    return `This action removes a #${id} wdd`;
  }
}
