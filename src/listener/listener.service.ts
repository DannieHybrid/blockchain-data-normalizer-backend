import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ethers } from 'ethers';

@Injectable()
export class ListenerService implements OnModuleInit {
  private readonly logger = new Logger(ListenerService.name);
  private provider: ethers.JsonRpcProvider;

  constructor(private configService: ConfigService) {}

  async onModuleInit() {
    const rpcUrl = this.configService.get<string>('INFURA_URL');
    this.provider = new ethers.JsonRpcProvider(rpcUrl);
    this.logger.log('🔗 Connected to Ethereum network via Infura');

    this.listenToBlocks();
  }

  private async listenToBlocks() {
    this.provider.on('block', async (blockNumber) => {
      this.logger.log(`📦 New block detected: ${blockNumber}`);

      const block = await this.provider.getBlock(blockNumber, true);
      if (!block?.transactions?.length) return;

      // Each transaction is a hash (string) → fetch details
      for (const txHash of block.transactions) {
        const tx = await this.provider.getTransaction(txHash);
        if (!tx) continue;

        this.logger.debug(
          `Tx: ${tx.hash} | From: ${tx.from} | To: ${tx.to} | Value: ${ethers.formatEther(tx.value)} ETH`,
        );
      }
    });
  }
}
