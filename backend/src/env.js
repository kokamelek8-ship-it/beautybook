import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

// Loads backend/.env if you made one. Without it, the normal settings are used.
const envFile = fileURLToPath(new URL('../.env', import.meta.url));
if (fs.existsSync(envFile)) process.loadEnvFile(envFile);
