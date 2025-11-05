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
import { shopifyDb } from '../config';

// Collection references
const shopsCollection = collection(shopifyDb, 'shops');
const productsCollection = collection(shopifyDb, 'products');
const ticketsCollection = collection(shopifyDb, 'tickets');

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

// Ticket operations
export const getTicketsByShopId = async (shopId) => {
  const q = query(ticketsCollection, where('shopId', '==', shopId));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
};

export const createTicket = async (ticketData) => {
  return await addDoc(ticketsCollection, ticketData);
};

export const updateTicket = async (ticketId, data) => {
  const docRef = doc(ticketsCollection, ticketId);
  await updateDoc(docRef, data);
}; 