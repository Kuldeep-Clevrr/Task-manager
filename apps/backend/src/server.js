import { app } from "./app.js";
import { connectDb } from "./config/db.js";
import { env, validateEnv } from "./config/env.js";

validateEnv();

connectDb()
  .then(() => {
    app.listen(env.port, () => {
      console.log(`API listening on port ${env.port}`);
    });
  })
  .catch((error) => {
    console.error("Failed to start API", error);
    process.exit(1);
  });
