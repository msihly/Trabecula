declare const connectMongoPrimary: (uri: string, replicaSet: string) => Promise<void>;

export { connectMongoPrimary };
