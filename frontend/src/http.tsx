// apiConfig.ts
const localbaseURL = 'http://localhost:8000/api';
const prodURl = 'https://api.eduexpertai.com/api'; // this is the URL of the backend server VPS 
const testAPIUrl = 'https://iteractivetestapi.eduexpertai.com/api'; // Test backend server for deployment

// Auto-switch based on environment
const getBaseURL = () => {
  // Check if we're in development mode
  if (import.meta.env.DEV) {
    return localbaseURL; // Local development
  }

  // Check custom environment variable for test vs production
  const apiEnv = import.meta.env.VITE_API_ENV || 'test';

  switch (apiEnv) {
    case 'local':
      return localbaseURL;
    case 'production':
    case 'prod':
      return prodURl;
    case 'test':
    default:
      return testAPIUrl;
  }
};

const baseURL = getBaseURL();
export default baseURL;

// Data_Encryption: true only in production, false otherwise (local/test)
const apiEnv = import.meta.env.VITE_API_ENV || (import.meta.env.DEV ? 'local' : 'test');
/**
 * Data_Encryption is enabled only in production environment.
 * Returns true for production, false for local and test.
 */

// export const Data_Encryption = false;  // Always true for enhanced security

export const Data_Encryption = (function getEncryptionFlag() {
  return apiEnv === 'production' || apiEnv === 'prod';
})();

// // Version Management System
export const MAIN_VERSION = 1;  
export const SUB_VERSION = 238;
export const BUILD_DATE = "2026-02-03 09:36:48 PM"; // Format: YYYY-MM-DD HH:mm:ss AM/PM
export const BUILD_TIMESTAMP = 1762449757000; // Unix timestamp for cache busting // Unix timestamp for cache busting

// Combined version string
export const APP_VERSION = `${MAIN_VERSION}.${SUB_VERSION}`;
export const VERSION_INFO = {
  version: APP_VERSION,
  mainVersion: MAIN_VERSION,
  subVersion: SUB_VERSION,
  buildDate: BUILD_DATE,
  buildTimestamp: BUILD_TIMESTAMP,
  environment: apiEnv
};


