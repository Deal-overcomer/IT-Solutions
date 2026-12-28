import { Field, Float, Int, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class AccountBalance {
  @Field(() => Int)
  id!: number;

  @Field()
  currency!: string;

  @Field(() => Float) // сумма обязательно с дробью
  balance!: number;

  @Field(() => Float)
  available!: number;
}

@ObjectType()
export class WalletUser {
  @Field()
  name!: string;

  @Field(() => [AccountBalance]) // явно указываем тип в массиве
  accounts!: AccountBalance[];
}
