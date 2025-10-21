import dotenv from "dotenv";
dotenv.config();

export const config = {
  app: {
    name: process.env.PROJECT_NAME,
    environment: process.env.ENVIRONMENT,
    port: process.env.PORT || 8081,
    baseUrl: process.env.BASE_URL,
  },
  security: {
    vtKey: process.env.VT_SECURITY_KEY,
    jwtSecret: process.env.JWT_SECRET_KEY,
    apiAccess: process.env.API_ACCESS_KEY,
  },
  gcloud: {
    projectId: process.env.GCLOUD_PROJECT_ID,
    region: process.env.GCLOUD_REGION,
    storageBucket: process.env.GCLOUD_STORAGE_BUCKET,
  },
  firebase: {
    projectId: process.env.FIREBASE_PROJECT_ID,
    privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
    databaseUrl: process.env.FIREBASE_DATABASE_URL,
    storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
  },
  arclyght: {
    endpoint: process.env.ARCLYGHT_ENDPOINT,
    apiKey: process.env.ARCLYGHT_API_KEY,
    model: process.env.ARCLYGHT_MODEL,
  },
  smtp: {
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
  monitoring: {
    enableLogs: process.env.ENABLE_LOGS === "true",
    logLevel: process.env.LOG_LEVEL || "info",
  },
};

console.log(`✅ [CONFIG] ${config.app.name} environment loaded successfully`);
