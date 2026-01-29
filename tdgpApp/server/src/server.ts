import dotenv from "dotenv";
dotenv.config();

import { connectDB } from "./config/db";
import { createApp } from "./app";

const startServer = async () => {
  await connectDB();
  const app = await createApp();

  const PORT = process.env.PORT || 4000;
  app.listen(PORT, () => {
    console.log(`🚀 GraphQL running at http://localhost:${PORT}/`);
  });
};

startServer();
