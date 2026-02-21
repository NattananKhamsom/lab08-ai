// src/core/firebase.ts
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore"; // นำเข้า Firestore ตามที่ใบงานกำหนด [cite: 64]

const firebaseConfig = {
  apiKey: "AIzaSyDj8xU3G73aOz6G7U1Ac2s_7FbVMDu0Tns",
  authDomain: "lab08-713d1.firebaseapp.com",
  projectId: "lab08-713d1",
  storageBucket: "lab08-713d1.firebasestorage.app",
  messagingSenderId: "645528034179",
  appId: "1:645528034179:web:c45687db4701a7be54b4b6"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig); // export ออกไปเพื่อให้ gemini.service.ts เรียกใช้ได้ 
export const db = getFirestore(app); // export firestore สำหรับใช้งานฐานข้อมูล [cite: 64]
