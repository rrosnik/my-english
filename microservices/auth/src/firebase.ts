// Import the functions you need from the SDKs you need
import admin from 'firebase-admin';

import serviceAccount from '../../../firebase-adminsdk.json';

const app = admin.initializeApp({
  credential: admin.credential.cert(serviceAccount as admin.ServiceAccount),
  databaseURL: 'https://english-db-644d6-default-rtdb.firebaseio.com',
  storageBucket: 'english-db-644d6.firebasestorage.app',
  projectId: 'english-db-644d6',
});

export const fb = {
  DB: admin.firestore(app),
  auth: admin.auth(app),
};
