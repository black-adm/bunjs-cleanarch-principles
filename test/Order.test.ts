import Order from "../src/domain/Order";
import Product from "../src/domain/Product";

test("Deve testar o pedido", () => {
  const order = new Order();
  order.addItem(new Product(1, "", 50), 2);
  const output = order.calculate(5);

  expect(output.total).toBe(1000);
});
