import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Transaction } from './transaction.schema';

@Injectable()
export class TransactionService {
  constructor(
    @InjectModel(Transaction.name) private txModel: Model<Transaction>,
  ) {}

  async saveTx(data: Partial<Transaction>) {
    const existing = await this.txModel.findOne({ txHash: data.txHash });
    if (existing) return existing;
    const tx = new this.txModel(data);
    return tx.save();
  }

  async getLatest(limit = 10) {
    return this.txModel.find().sort({ blockNumber: -1 }).limit(limit);
  }

  async getByAddress(address: string) {
    return this.txModel.find({
      $or: [{ from: address }, { to: address }],
    });
  }
}
