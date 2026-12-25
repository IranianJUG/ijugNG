
export const environment = {
  API_URL :"/api",
  // Quarkus event API; src/proxy.conf.js forwards it to the local backend
  EVENT_API_URL: "/api/v1",
  // Gallery images, from the same Quarkus API
  GALLERY_API_URL: "/api/gallery",
  APP_VERSION: "0.0.1",
  APP_THEME: "winter",
  TOKEN_STORAGE_KEY: "userToken",
  TOKEN_EXPIRE_TIME: 1000,
  IMAGE_URL: "https://api.awscloud.ir/storage/",
  PUBLIC_URL: "https://api.awscloud.ir/",
  // Latest framework versions (see docs/framework-versions.md).
  // Point this at the backend endpoint once it exists, e.g. "https://api.awscloud.ir/api/framework-versions".
  VERSIONS_URL: "/versions.json"
};
