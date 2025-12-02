import express, { type Express } from "express";

export class Server {
  private app: Express;
  private port: number;

  constructor(port: number = 3000) {
    this.app = express();
    this.port = port;
    this.setupRoutes();
  }

  private setupRoutes() {
    this.app.get("/currency", (_, res) => {
      res.json({ value: 5 });
    });
  }

  start() {
    this.app.listen(this.port, () => {
      console.log(`Server is running on port ${this.port}`);
    });
  }
}
