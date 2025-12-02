import Item from "./Item";
import type Product from "./Product";

export default class Order {
  items: Item[];

  constructor() {
    this.items = [];
  }

  addItem(product: Product, quantity: number) {
    this.items.push(new Item(product.productId, product.price, quantity));
  }

  calculate(currency: number) {
    let subtotal = 0;
    let discount = 0;

    for (const item of this.items) {
      const itemPrice = item.price * item.quantity;
      subtotal += itemPrice;
      if (item.quantity >= 3) discount += (itemPrice * 20) / 100;
    }

    let total = subtotal - discount;
    const tax = total;
    total += tax;

    return {
      subtotal: subtotal * currency,
      discount: discount * currency,
      tax: tax * currency,
      total: total * currency,
    };
  }
}
