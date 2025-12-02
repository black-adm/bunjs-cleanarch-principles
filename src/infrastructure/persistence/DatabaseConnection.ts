import pgPromise, {
  type IDatabase,
  type IInitOptions,
  type IMain,
} from "pg-promise";

export default interface DatabaseConnection {
  query<T = any>(statement: string, params?: any[]): Promise<T[]>;
  close(): Promise<void>;
}

export class PgPromiseAdapter implements DatabaseConnection {
  private pgp: IMain;
  private connection: IDatabase<any>;

  constructor() {
    const initOptions: IInitOptions = {};
    this.pgp = pgPromise(initOptions);

    const emptyDatabaseURL = "postgres://user:password@localhost:5432/dbname";
    const connectionString = process.env.DATABASE_URL ?? emptyDatabaseURL;
    this.connection = this.pgp(connectionString);
  }

  async query<T = any>(statement: string, params?: any[]): Promise<T[]> {
    return this.connection.any<T>(statement, params);
  }

  async close(): Promise<void> {
    await this.pgp.end();
  }
}
