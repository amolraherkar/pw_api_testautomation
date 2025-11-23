import 'dotenv/config';

const environments = {
  development: {
    baseURL: process.env.DEV_BASE_URL || 'https://api.dev.example.com',
    clientId: process.env.DEV_CLIENT_ID,
    clientSecret: process.env.DEV_CLIENT_SECRET,
    tokenURL: process.env.DEV_TOKEN_URL || 'https://auth.dev.example.com/oauth/token'
  },
  staging: {
    baseURL: process.env.STAGING_BASE_URL || 'https://api.staging.example.com',
    clientId: process.env.STAGING_CLIENT_ID,
    clientSecret: process.env.STAGING_CLIENT_SECRET,
    tokenURL: process.env.STAGING_TOKEN_URL || 'https://auth.staging.example.com/oauth/token'
  },
  production: {
    baseURL: process.env.PROD_BASE_URL || 'https://api.example.com',
    clientId: process.env.PROD_CLIENT_ID,
    clientSecret: process.env.PROD_CLIENT_SECRET,
    tokenURL: process.env.PROD_TOKEN_URL || 'https://auth.example.com/oauth/token'
  }
};

const currentEnv = process.env.ENVIRONMENT || 'development';
export default environments[currentEnv];