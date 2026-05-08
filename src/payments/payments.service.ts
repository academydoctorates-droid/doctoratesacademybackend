import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { Payment } from './entities/payment.entity';

const Razorpay = require('razorpay');

@Injectable()
export class PaymentsService {
  private razorpay: any;

  constructor(
    @InjectModel('Payment') private paymentModel: Model<Payment>,
  ) {
    this.razorpay = new Razorpay({
      key_id: 'rzp_test_UCojw0OfaGr3md',
      key_secret: 'toDuAe8XXhyjVvYoSvoUlP8M',
    });
  }

  async createOrder(createPaymentDto: CreatePaymentDto): Promise<Payment> {
    const { amount,contact,email,name } = createPaymentDto;

    const options = {
      amount: Number(amount) * 100,
      currency: 'INR',
      receipt: `receipt_${Date.now()}`,
    };

    try {
      const order = await this.razorpay.orders.create(options);

      const createdPayment = new this.paymentModel({
        id: order.id,
        name: name,
        amount: order.amount,
        currency: order.currency,
        receipt: order.receipt,
        status: order.status,
      contact: contact,
        email: email,
      });

      await createdPayment.save();
      return createdPayment;
    } catch (error) {
      console.error(error);
      throw new InternalServerErrorException('Failed to create payment order');
    }
  }
}
