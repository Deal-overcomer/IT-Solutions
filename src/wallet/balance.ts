export interface BalanceTransaction {
  amount: number;
  status: string;
}

export interface OutgoingTransaction extends BalanceTransaction {
  children: BalanceTransaction[];
}

export interface AccountTransactions {
  incoming: BalanceTransaction[];
  outgoing: OutgoingTransaction[];
}

export interface CalculatedBalance {
  balance: number;
  available: number;
}

function roundAmount(amount: number) {
  return Math.round(amount * 100) / 100; // округляем сумму до двух знаков
}

export function calculateBalance(
  account: AccountTransactions,
): CalculatedBalance {
  const incoming = account.incoming // В баланс зачисляем только завершённые входящие операции
    .filter((transaction) => transaction.status === 'COMPLETED')
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  // списания и удержания учитываем отдельно
  const totals = account.outgoing.reduce(
    (result, transaction) => {
      switch (transaction.status) {
        case 'COMPLETED':
          result.balance -= transaction.amount;
          break;
        case 'HELD': {
          const released = transaction.children
            .filter(
              (child) =>
                child.status === 'COMPLETED' || child.status === 'FAILED',
            )
            .reduce((sum, child) => sum + child.amount, 0);

          result.reserved += Math.max(0, transaction.amount - released);
          break;
        }
      }

      return result;
    },
    { balance: incoming, reserved: 0 },
  );

  return {
    balance: roundAmount(totals.balance),
    available: roundAmount(totals.balance - totals.reserved), // удержания уменьшают доступную сумму, сохраняя баланс счёта
  };
}
