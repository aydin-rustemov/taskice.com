// backend/config/firebaseAdmin.ts
import * as admin from 'firebase-admin';
import path from 'path';
import dotenv from 'dotenv';

dotenv.config(); // .env faylındakı dəyişənləri yüklə

const serviceAccountPath = process.env.FIREBASE_SERVICE_ACCOUNT_KEY_PATH;

if (!serviceAccountPath) {
  console.error('XƏTA: FIREBASE_SERVICE_ACCOUNT_KEY_PATH mühit dəyişəni təyin edilməyib.');
  console.error('Zəhmət olmasa, .env faylını yoxlayın və serviceAccountKey.json faylının yolunu düzgün təyin edin.');
  process.exit(1); 
}

let serviceAccount: admin.ServiceAccount;
try {
  serviceAccount = require(path.resolve(serviceAccountPath));
} catch (error) {
  console.error(`XƏTA: Service Account Key faylı "${serviceAccountPath}" yüklənə bilmədi.`);
  console.error('Xətanın detalları:', error);
  process.exit(1);
}

if (!admin.apps.length) {
  try {
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount)
    });
    console.log('Firebase Admin SDK uğurla başladıldı.');
  } catch (error) {
    console.error('XƏTA: Firebase Admin SDK başlatılırken hata oluştu:', error);
    process.exit(1); 
  }
}

export default admin;