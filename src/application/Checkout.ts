import Order from "../domain/Order";
import type { CurrencyGatewayHTTP } from "../infrastructure/gateway/CurrencyGateway";
import type { ProductRepositoryDatabase } from "../infrastructure/repository/ProductRepository";

export default class Checkout {
  constructor(
    readonly productRepository: ProductRepositoryDatabase,
    readonly currencyGateway: CurrencyGatewayHTTP,
  ) {}

  async execute(input: Order) {
    const currency = await this.currencyGateway.getCurrency();
    const order = new Order();

    for (const item of input.items) {
      const product = await this.productRepository.getProduct(item.productId);
      order.addItem(product, item.quantity);
    }

    const output = order.calculate(currency.value);
    return output;
  }
}
