import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import * as admin from "firebase-admin";

// Initialize Firebase Admin lazily or via Application Default Credentials
let adminInitialized = false;

function getFirebaseAdmin() {
  if (!adminInitialized) {
    try {
      // It will use GOOGLE_APPLICATION_CREDENTIALS if set, or can be initialized with no args in GCP environments
      // For local or preview environments without proper service account, it might throw or warn, 
      // but we add a try-catch so it won't crash the server start.
      if (process.env.FIREBASE_SERVICE_ACCOUNT) {
        const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
        admin.initializeApp({
          credential: admin.credential.cert(serviceAccount)
        });
      } else {
        admin.initializeApp();
      }
      adminInitialized = true;
    } catch (err: any) {
      console.warn("Failed to initialize Firebase Admin, FCM may not work:", err.message);
    }
  }
  return admin;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route to send FCM notifications
  app.post("/api/send-sos-alert", async (req, res) => {
    try {
      const { tokens, title, body, data } = req.body;
      
      if (!tokens || !tokens.length) {
        return res.status(400).json({ error: "No target tokens provided" });
      }

      const firebaseAdmin = getFirebaseAdmin();
      
      const message = {
        notification: { title, body },
        data: data || {},
        tokens: tokens, // array of FCM device tokens
        android: {
          priority: "high" as const,
        },
        apns: {
          payload: {
            aps: {
              sound: "default",
            }
          }
        }
      };

      const response = await firebaseAdmin.messaging().sendEachForMulticast(message);
      res.json({ success: true, response });
    } catch (err: any) {
      console.error("FCM Send Error:", err);
      res.status(500).json({ error: err.message });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
