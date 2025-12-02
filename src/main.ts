import { Server } from "./infrastructure/http/CurrencyServer";

const server = new Server(3000);
server.start();
