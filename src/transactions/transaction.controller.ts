import { Controller, Get, Param, Query } from '@nestjs/common';
import { TransactionService } from './transaction.service';

@Controller('transactions')
export class TransactionController {
  constructor(private readonly txService: TransactionService) {}

  @Get('latest')
  getLatest(@Query('limit') limit?: number) {
    return this.txService.getLatest(limit);
  }

  @Get(':address')
  getByAddress(@Param('address') address: string) {
    return this.txService.getByAddress(address);
  }
}
