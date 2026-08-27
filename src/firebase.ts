import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, browserLocalPersistence, setPersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Cùng project Firebase dùng chung cho toàn hệ sinh thái tuandv.id.vn (ConnectDoctor,
// tuandv-landing, xsmbapi backend) — public web config, an toàn nhúng client-side (giới hạn
// bởi Firebase Authorized domains, không phải bằng cách giữ bí mật giá trị này).
const firebaseConfig = {
  apiKey: 'AIzaSyD3xDlMt7aYdYsutNLYoMcm63LoLt_1Oxo',
  authDomain: 'connectdoctor-8d202.firebaseapp.com',
  projectId: 'connectdoctor-8d202',
  storageBucket: 'connectdoctor-8d202.firebasestorage.app',
  messagingSenderId: '1063151091025',
  appId: '1:1063151091025:web:9f7613a32dcfe2d54fa770',
};

export const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

setPersistence(auth, browserLocalPersistence).catch(() => undefined);
