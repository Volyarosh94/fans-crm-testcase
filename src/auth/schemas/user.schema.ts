import { HydratedDocument } from 'mongoose';
import { Prop, SchemaFactory, Schema } from '@nestjs/mongoose';
import bcrypt from 'bcryptjs';

export type UserDocument = HydratedDocument<User & Document>

@Schema()
export class User{
  @Prop({type: String, required: true, unique: true, example: 'test@gmail.com'})
  email: string;

  @Prop({type: String, required: true})
  name: string;

  @Prop({type: String, required: false})
  phoneNumber: string;

  @Prop({type: String, required: false})
  dateOfBirth: Date;

  @Prop({type: String, required: true, select: false})
  password: string;
}

export const UserSchema = SchemaFactory.createForClass(User);

UserSchema.pre('save', async function () {
  if (!this.isModified('password')) return;
  this.password = await bcrypt.hash(this.password, 10);
});