import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Transaction extends Document {
  @Prop({ required: true })
  blockNumber: number;

  @Prop({ required: true })
  txHash: string;

  @Prop()
  from: string;

  @Prop()
  to: string;

  @Prop()
  valueEth: number;

  @Prop()
  timestamp: number;
}

export const TransactionSchema = SchemaFactory.createForClass(Transaction);
