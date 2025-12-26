import { Client } from "cassandra-driver";
import path from "path";
import "dotenv/config";


async function run() {
  const client = new Client({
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


  await client.connect();

  await client.execute("INSERT INTO tables.urls (short_key, original_url, created_at) VALUES (?, ?, ?);", ["abc123", "https://www.google.com", new Date()]);
  const rs = await client.execute("SELECT original_url FROM tables.urls WHERE short_key = 'abc123';");
  console.log(`Your cluster returned ${rs.rowLength} row(s)`);
  rs.rows.forEach(row => {
    console.log(row.get('original_url'));
  });

  await client.shutdown();
}

// Run the async function
run();