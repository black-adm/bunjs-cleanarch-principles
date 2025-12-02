import Product from "../../domain/Product";
import type DatabaseConnection from "../persistence/DatabaseConnection";

export default interface ProductRepository {
  getProduct(productId: number): Promise<Product>;
}

export class ProductRepositoryDatabase implements ProductRepository {
  constructor(readonly connection: DatabaseConnection) {}

  async getProduct(productId: number): Promise<Product> {
    const [productData] = await this.connection.query(
      "SELECT * FROM product WHERE product_id = $1",
      [productId],
    );

    return new Product(
      productData.product_id,
      productData.name,
      parseFloat(productData.price),
    );
  }
}
