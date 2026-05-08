import { PartialType } from '@nestjs/swagger';
import { CreateWddDto } from './create-wdd.dto';

export class UpdateWddDto extends PartialType(CreateWddDto) {}
