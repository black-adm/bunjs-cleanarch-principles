import axios from "axios";

export default interface CurrencyGateway {
  getCurrency(): Promise<{ value: number }>;
}

export class CurrencyGatewayHTTP implements CurrencyGateway {
  async getCurrency(): Promise<{ value: number }> {
    const response = await axios.get("http://localhost:3000/currency");
    const currency = response.data;
    return currency;
  }
}

export class CurrencyGatewayFake implements CurrencyGateway {
  async getCurrency(): Promise<{ value: number }> {
    return { value: 5 };
  }
}
