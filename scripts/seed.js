// scripts/seed.js
// Ejecuta este script para cargar productos de ejemplo en Firestore:
// node scripts/seed.js

const { initializeApp } = require("firebase/app");
const { getFirestore, collection, addDoc, serverTimestamp } = require("firebase/firestore");

// ⚠️ Reemplaza con tu configuración
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const PRODUCTS = [
  { name: "M&M's Maní", brand: "Mars", category: "snacks", price: 4500, discount: 0, stock: 20, image: "https://placehold.co/200x200/f4a261/fff?text=M%26M's" },
  { name: "Snickers Barrita", brand: "Mars", category: "snacks", price: 3200, discount: 10, stock: 15, image: "https://placehold.co/200x200/8d99ae/fff?text=Snickers" },
  { name: "Vanish Quitamanchas", brand: "Vanish", category: "aseo", price: 18900, discount: 0, stock: 8, image: "https://placehold.co/200x200/e63946/fff?text=Vanish" },
  { name: "Papel Higienico Everhouse", brand: "Everhouse", category: "aseo", price: 12500, discount: 5, stock: 30, image: "https://placehold.co/200x200/457b9d/fff?text=Papel" },
  { name: "Leche Entera 1L", brand: "Selecta", category: "lacteos", price: 4800, discount: 0, stock: 25, image: "https://placehold.co/200x200/a8dadc/222?text=Leche" },
  { name: "Electrolit Naranja", brand: "Electrolit", category: "bebidas", price: 5900, discount: 0, stock: 40, image: "https://placehold.co/200x200/06d6a0/fff?text=Electrolit" },
  { name: "Old Parr 750ml", brand: "Old Parr", category: "licores", price: 89000, discount: 0, stock: 5, image: "https://placehold.co/200x200/8338ec/fff?text=Old+Parr" },
  { name: "Pedigree Adulto 2kg", brand: "Pedigree", category: "mascotas", price: 32000, discount: 8, stock: 12, image: "https://placehold.co/200x200/e9c46a/222?text=Pedigree" },
  { name: "Pasta Doria 500g", brand: "Doria", category: "despensa", price: 5200, discount: 0, stock: 50, image: "https://placehold.co/200x200/d62828/fff?text=Doria" },
  { name: "Avena Selecta 300g", brand: "Selecta", category: "despensa", price: 7800, discount: 15, stock: 18, image: "https://placehold.co/200x200/e63946/fff?text=Avena" },
];

async function seed() {
  console.log("🌱 Iniciando seed de productos...");
  for (const product of PRODUCTS) {
    await addDoc(collection(db, "products"), {
      ...product,
      createdAt: serverTimestamp(),
    });
    console.log(`✅ ${product.name}`);
  }
  console.log("🎉 Seed completado!");
  process.exit(0);
}

seed().catch((e) => {
  console.error("❌ Error en seed:", e);
  process.exit(1);
});
