import Checkout from "../src/application/Checkout";
import { CurrencyGatewayFake } from "../src/infrastructure/gateway/CurrencyGateway";
import { PgPromiseAdapter } from "../src/infrastructure/persistence/DatabaseConnection";
import { ProductRepositoryDatabase } from "../src/infrastructure/repository/ProductRepository";

test("Deve fazer o checkout", async () => {
  const input = {
    email: "rodrigo@branas.io",
    items: [
      { productId: 2, quantity: 2 },
      { productId: 3, quantity: 3 },
    ],
  };

  const connection = new PgPromiseAdapter();
  const productDAO = new ProductRepositoryDatabase(connection);
  const currencyGateway = new CurrencyGatewayFake();
  const checkout = new Checkout(productDAO, currencyGateway);
  const output = await checkout.execute(input);

  expect(output.subtotal).toBe(5000);
  expect(output.discount).toBe(900);
  expect(output.tax).toBe(4100);
  expect(output.total).toBe(8200);

  await connection.close();
});
