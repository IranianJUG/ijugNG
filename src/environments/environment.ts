export const environment = {
  API_URL :"https://api.awscloud.ir/api",
  // Quarkus event API; it must be deployed at this address before the site goes live
  EVENT_API_URL: "https://api.awscloud.ir/api/v1",
  // Gallery images, from the same Quarkus API
  GALLERY_API_URL: "https://api.awscloud.ir/api/gallery",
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
