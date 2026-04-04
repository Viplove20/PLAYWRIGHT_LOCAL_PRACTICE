import dotenv from 'dotenv';

// Load .env ONLY if not in CI
if (!process.env.CI) {
  dotenv.config();
}

export const ENV = {
    BASE_URL: process.env.BASE_URL,
    USER_NAME: process.env.USER_NAME,
    PASSWORD: process.env.PASSWORD
}