import { 
  collection, 
  query, 
  where, 
  getDocs, 
  doc, 
  getDoc,
  updateDoc,
  addDoc,
  deleteDoc
} from 'firebase/firestore';
import { wordpressDb } from '../config';

// Collection references
const shopsCollection = collection(wordpressDb, 'shops');
const productsCollection = collection(wordpressDb, 'products');

// Shop operations
export const getShops = async () => {
  const querySnapshot = await getDocs(shopsCollection);
  return querySnapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
};

export const getShopById = async (shopId) => {
  const docRef = doc(shopsCollection, shopId);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    return {
      id: docSnap.id,
      ...docSnap.data()
    };
  }
  return null;
};

export const updateShop = async (shopId, data) => {
  const docRef = doc(shopsCollection, shopId);
  await updateDoc(docRef, data);
};

// Product operations
export const getProductsByShopId = async (shopId) => {
  const q = query(productsCollection, where('shopId', '==', shopId));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
};

export const addProduct = async (productData) => {
  return await addDoc(productsCollection, productData);
};

export const updateProduct = async (productId, data) => {
  const docRef = doc(productsCollection, productId);
  await updateDoc(docRef, data);
};

export const deleteProduct = async (productId) => {
  const docRef = doc(productsCollection, productId);
  await deleteDoc(docRef);
}; 