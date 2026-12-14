import { MongoMemoryServer } from 'mongodb-memory-server';

interface MongoProcessOptions {
    args?: string[];
    binary?: NonNullable<ConstructorParameters<typeof MongoMemoryServer>[0]>["binary"];
    dbName: string;
    dbPath: string;
    port: number;
    replicaSet: string;
}
declare const registerMongoProcess: (getOptions: () => Promise<MongoProcessOptions>) => void;

export { registerMongoProcess };
export type { MongoProcessOptions };
