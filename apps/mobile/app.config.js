const path = require('path');
const dotenv = require('dotenv');

// Load .env from project root
const envPath = path.resolve(__dirname, '../../.env');
const envConfig = dotenv.config({ path: envPath });

if (envConfig.error) {
  console.warn('Warning: Could not load .env from root. Using system environment variables.');
}

module.exports = ({ config }) => {
  return {
    ...require('./expo.json').expo,
    extra: {
      ...config?.extra,
      // Make root .env variables available to the app
      apiUrl: process.env.EXPO_PUBLIC_API_URL,
      supabaseUrl: process.env.EXPO_PUBLIC_SUPABASE_URL,
      supabaseAnonKey: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY,
    },
  };
};

