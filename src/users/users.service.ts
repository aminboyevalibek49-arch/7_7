import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from '../schemas/user.schema';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name) private userModel: Model<UserDocument>,
  ) {}

  findByTelegramId(telegramId: number) {
    return this.userModel.findOne({ telegramId });
  }

  create(telegramId: number) {
    return this.userModel.create({ telegramId, step: 'phone' });
  }

  setStep(telegramId: number, step: string) {
    return this.userModel.updateOne({ telegramId }, { step });
  }

  setPhone(telegramId: number, phone: string) {
    return this.userModel.updateOne({ telegramId }, { phone });
  }

  setLocation(telegramId: number, latitude: number, longitude: number) {
    return this.userModel.updateOne(
      { telegramId },
      { location: { latitude, longitude } },
    );
  }

  setName(telegramId: number, fullName: string) {
    return this.userModel.updateOne({ telegramId }, { fullName });
  }
}
