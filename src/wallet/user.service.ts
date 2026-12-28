import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { calculateBalance } from './balance.js';
import { WalletUser } from './models/wallet.model.js';

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) {}

  async getUser(name: string): Promise<WalletUser | null> {
    // загружаем счета и операции вместе
    const user = await this.prisma.user.findFirst({
      where: { name },
      orderBy: { id: 'asc' },
      include: {
        accounts: {
          orderBy: { id: 'asc' },
          include: {
            incoming: {
              orderBy: { id: 'asc' },
              select: { amount: true, status: true },
            },
            outgoing: {
              orderBy: { id: 'asc' },
              select: {
                amount: true,
                status: true,
                children: {
                  orderBy: { id: 'asc' },
                  select: { amount: true, status: true },
                },
              },
            },
          },
        },
      },
    });

    if (user === null) {
      return null;
    }

    // для каждого счёта рассчитываем суммы в его валюте
    const accounts = user.accounts.map((account) => {
      const amounts = calculateBalance({
        incoming: account.incoming,
        outgoing: account.outgoing,
      });

      return {
        id: account.id,
        currency: account.currency,
        balance: amounts.balance,
        available: amounts.available,
      };
    });

    return { name: user.name, accounts };
  }
}
