import "dotenv/config";
import { Client } from "cassandra-driver";
import path from "path";

const db = new Client({
    cloud: {
      secureConnectBundle: path.join(
        __dirname,
        "..",
        "config",
        "secure-connect-shortner.zip"
      ),
    },
    credentials: {
      username: process.env.ASTRA_CLIENT_ID!,
      password: process.env.ASTRA_CLIENT_SECRET!,
    },
  });

export default db;