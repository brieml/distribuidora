// src/services/firebase.js
// =============================================
// INSTRUCCIONES DE CONFIGURACIÓN:
// 1. Ve a https://console.firebase.google.com
// 2. Crea un proyecto llamado "donde-rosario"
// 3. Agrega una app web
// 4. Copia tu firebaseConfig aquí abajo
// 5. Activa Firestore Database y Authentication (email/password)
// =============================================

import { initializeApp } from "firebase/app";
import {
  getFirestore,
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
  orderBy,
  serverTimestamp,
  onSnapshot,
} from "firebase/firestore";
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from "firebase/auth";

// 🔧 REEMPLAZA ESTOS VALORES CON TU CONFIGURACIÓN DE FIREBASE
const firebaseConfig = {
  apiKey: "AIzaSyC0p1m-cuNnY0bmhPjcmtDaaoF7jABdNjE",
  authDomain: "distribuidora-89a08.firebaseapp.com",
  projectId: "distribuidora-89a08",
  storageBucket: "distribuidora-89a08.firebasestorage.app",
  messagingSenderId: "753247712304",
  appId: "1:753247712304:web:bd1bd833b7f46369dd69f5",
  measurementId: "G-R65NBQRW6M"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

// ─── PRODUCTS ────────────────────────────────────────────────
export const getProducts = async (category = null) => {
  try {
    let q = category
      ? query(collection(db, "products"), where("category", "==", category), orderBy("createdAt", "desc"))
      : query(collection(db, "products"), orderBy("createdAt", "desc"));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  } catch (e) {
    console.error("getProducts error:", e);
    return [];
  }
};

export const addProduct = async (product) => {
  return await addDoc(collection(db, "products"), {
    ...product,
    createdAt: serverTimestamp(),
  });
};

export const updateProduct = async (id, data) => {
  return await updateDoc(doc(db, "products", id), data);
};

export const deleteProduct = async (id) => {
  return await deleteDoc(doc(db, "products", id));
};

// ─── ORDERS ──────────────────────────────────────────────────
export const createOrder = async (order) => {
  return await addDoc(collection(db, "orders"), { 
    ...order,
    status: "pending",
    createdAt: serverTimestamp(), // ✅ Asegura que sea Timestamp de Firestore
  });
};

export const getUserOrders = async (userId) => {
  try {
    const q = query(
      collection(db, "orders"),
      where("userId", "==", userId),
      orderBy("createdAt", "desc")
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  } catch (e) {
    console.error("getUserOrders error:", e);
    // Fallback: intentar sin orderBy si falta índice
    if (e.code === "failed-precondition") {
      console.warn("⚠️ Falta índice. Intentando sin orderBy...");
      const q = query(collection(db, "orders"), where("userId", "==", userId));
      const snap = await getDocs(q);
      return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    }
    return [];
  }
};

export const listenOrders = (userId, callback, onError) => {
  try {
    const q = query(
      collection(db, "orders"),
      where("userId", "==", userId),
      orderBy("createdAt", "desc")
    );
    
    return onSnapshot(q, 
      (snap) => {
        const orders = snap.docs.map((d) => {
          const data = d.data();
          // ✅ Debug: verificar estructura de cada orden
          console.log("📦 Orden:", {
            id: d.id,
            userId: data.userId,
            createdAt: data.createdAt,
            items: data.items?.length
          });
          return { id: d.id, ...data };
        });
        callback(orders);
      },
      (error) => {
        console.error("❌ listenOrders error:", error.code, error.message);
        
        // 🔥 Si es error de índice, usar fallback con getDocs
        if (error.code === "failed-precondition") {
          console.warn("⚠️ Índice faltante. Usando fallback...");
          getUserOrders(userId).then(callback).catch(onError);
          return;
        }
        
        // 🔐 Si es error de permisos
        if (error.code === "permission-denied") {
          console.error("🔐 Reglas de Firestore bloquean la lectura");
        }
        
        if (onError) onError(error);
        callback([]); // Evita que se quede cargando
      }
    );
  } catch (e) {
    console.error("❌ listenOrders setup error:", e);
    if (onError) onError(e);
    return () => {};
  }
};

// ─── AUTH ─────────────────────────────────────────────────────
export const loginUser = (email, password) =>
  signInWithEmailAndPassword(auth, email, password);

export const registerUser = async (email, password, displayName, additionalData = {}) => {
  // 1. Crear usuario en Authentication
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  
  // 2. Actualizar perfil con nombre
  await updateProfile(cred.user, { displayName });
  
  // 3. Crear documento del usuario en Firestore
  await addDoc(collection(db, "users"), {
    uid: cred.user.uid,
    email,
    displayName,
    createdAt: serverTimestamp(),
    ...additionalData, // Para datos extra como teléfono, dirección, etc.
  });
  
  return cred;
};

export const logoutUser = () => signOut(auth);

export const onAuth = (callback) => onAuthStateChanged(auth, callback);

// ➕ NUEVA FUNCIÓN: Obtener datos del usuario desde Firestore
export const getUserData = async (uid) => {
  try {
    const q = query(collection(db, "users"), where("uid", "==", uid));
    const snap = await getDocs(q);
    if (!snap.empty) {
      return { id: snap.docs[0].id, ...snap.docs[0].data() };
    }
    return null;
  } catch (e) {
    console.error("getUserData error:", e);
    return null;
  }
};
