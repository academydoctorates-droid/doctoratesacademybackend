import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { WddService } from './wdd.service';
import { CreateWddDto } from './dto/create-wdd.dto';
import { UpdateWddDto } from './dto/update-wdd.dto';

@Controller('wdd')
export class WddController {
  constructor(private readonly wddService: WddService) {}

  @Post()
  create(@Body() createWddDto: CreateWddDto) {
    return this.wddService.create(createWddDto);
  }

  @Get()
  findAll() {
    return this.wddService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.wddService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateWddDto: UpdateWddDto) {
    return this.wddService.update(+id, updateWddDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.wddService.remove(+id);
  }
}
