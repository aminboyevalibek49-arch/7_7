import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

export type UserDocument = User & Document;

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true, unique: true })
  telegramId: number;

  @Prop()
  phone: string;

  @Prop()
  fullName: string;

  @Prop({ type: { latitude: Number, longitude: Number }, _id: false })
  location: { latitude: number; longitude: number };

  @Prop({ default: "phone" })
  step: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
