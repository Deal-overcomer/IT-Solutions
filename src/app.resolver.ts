import { Args, Query, Resolver } from '@nestjs/graphql';
import { WalletUser } from './wallet/models/wallet.model.js';
import { UserService } from './wallet/user.service.js';

@Resolver()
export class AppResolver {
  constructor(private readonly userService: UserService) {} // передаем сервис юзеров

  @Query(() => String)
  ping(): string {
    return 'pong';
  }

  @Query(() => WalletUser, { nullable: true }) // ищем юзера по имени либо нулл
  async user(
    @Args('name', { type: () => String }) name: string,
  ): Promise<WalletUser | null> {
    return this.userService.getUser(name);
  }
}
