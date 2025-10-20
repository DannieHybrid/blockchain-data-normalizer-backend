import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule } from '@nestjs/config';
import { ListenerModule } from './listener/listener.module';
import { TransactionModule } from './transactions/transaction.module';
import { Connection } from 'mongoose';
import { InjectConnection } from '@nestjs/mongoose';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    MongooseModule.forRoot(
      process.env.MONGODB_URI ||
        'mongodb://127.0.0.1:27017/blockchain-normalizer',
    ),
    ListenerModule,
    TransactionModule,
  ],
})
export class AppModule {
  constructor(@InjectConnection() private readonly connection: Connection) {
    this.connection.once('open', () => {
      console.log('✅ MongoDB connected successfully');
    });

    this.connection.on('error', (err) => {
      console.error('❌ MongoDB connection error:', err);
    });

    this.connection.on('connected', () => {
      console.log('🔗 Mongoose connection established');
    });
  }
}
