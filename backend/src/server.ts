import { createApp } from './app.js';
import { connectDB } from './config/db.js';
import { configureCloudinary } from './config/cloudinary.js';
import { env } from './config/env.js';

const startServer = async () => {
  await connectDB();
  configureCloudinary();

  const app = createApp();
  app.listen(env.port, () => {
    console.log(`Server running on port ${env.port}`);
  });
};

startServer().catch((error) => {
  console.error('Server startup failed', error);
  process.exit(1);
});
