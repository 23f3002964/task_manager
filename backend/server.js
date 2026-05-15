/**
 * Task Manager API - Entry Point
 * Full-stack task management application with authentication
 */

import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import app from './src/app.js';

// Load environment variables
dotenv.config();

// Get __dirname equivalent for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || 'development';

// Start server
app.listen(PORT, () => {
  console.log(`\n✅ Task Manager API running on port ${PORT}`);
  console.log(`📊 Environment: ${NODE_ENV}`);
  console.log(`🔗 API Base URL: http://localhost:${PORT}\n`);
});
