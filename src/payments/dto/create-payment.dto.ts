// src/payments/dto/create-payment.dto.ts
import { IsNumber, IsPositive, IsString } from 'class-validator';

export class CreatePaymentDto {
  @IsNumber()
  @IsPositive()
  amount: number;

  @IsString()
  name: string;


  @IsString()
  email: string;

  @IsNumber()
  @IsPositive()
  contact: number;

}
