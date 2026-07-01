import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class AdminRecipient extends Document {
  @Prop({ required: true })
  name!: string;

  @Prop()
  age?: number;

  @Prop()
  gender?: string;

  @Prop({ required: true })
  bloodType!: string;

  @Prop({ required: true })
  hospital!: string;

  @Prop()
  city?: string;

  @Prop()
  phone?: string;

  @Prop({ required: true, enum: ['Active', 'Inactive'], default: 'Active' })
  status!: string;

  @Prop()
  requestDate?: string;

  @Prop()
  sourceRequestId?: string;

  @Prop({ enum: ['AdminRequest', 'BloodRequest', 'Manual'], default: 'Manual' })
  sourceType?: string;
}

export const AdminRecipientSchema =
  SchemaFactory.createForClass(AdminRecipient);
