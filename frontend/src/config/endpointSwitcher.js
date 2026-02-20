/**
 * Simple API Endpoint Switcher
 * Switch between different backend servers easily
 */

// Define available API endpoints
const URL1 = 'https://tpabackend.talentpool-academy.in/api'; // Production TPA Backend
const URL2 = 'http://localhost:8001/api'; // PHP Local Backend
const URL3 = 'http://localhost:8000/api'; // Django Local Backend
const URL4 = 'https://api.eduexpertai.com/api'; // VPS Backend
const URL5 = 'https://builder-api.example.com/api'; // Builder.io Backend

// Choose which endpoint to use
export const baseURL = URL3; // Currently using Django Local
export const baseURL1 = URL3; // Django endpoint
export const baseURL2 = URL2; // PHP endpoint

// Configuration settings
export const Data_Encryption = false;

// Environment detection
export const isProduction =
  window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1';
export const isDevelopment = !isProduction;

// Active endpoint info for debugging
export const activeEndpoint = {
  url: baseURL,
  type:
    baseURL === URL1
      ? 'Production TPA'
      : baseURL === URL2
        ? 'PHP Local'
        : baseURL === URL3
          ? 'Django Local'
          : baseURL === URL4
            ? 'VPS'
            : baseURL === URL5
              ? 'Builder.io'
              : 'Unknown',
  encryption: Data_Encryption,
};

// Log current configuration in development
if (isDevelopment) {
  //console('🔗 Active API Endpoint:', activeEndpoint);
}

// Export all URLs for easy switching
export const endpoints = {
  production: URL1,
  phpLocal: URL2,
  djangoLocal: URL3,
  vps: URL4,
  builderIo: URL5,
};
