import { 
  collection, 
  query, 
  where, 
  getDocs, 
  doc, 
  getDoc,
  updateDoc,
  addDoc,
  deleteDoc,
  orderBy,
  limit
} from 'firebase/firestore';
import { supportWidgetDb } from '../config';

// Collection references
const ticketsCollection = collection(supportWidgetDb, 'tickets');
const messagesCollection = collection(supportWidgetDb, 'messages');

// Ticket operations
export const getTickets = async (limit = 50) => {
  const q = query(ticketsCollection, orderBy('createdAt', 'desc'), limit(limit));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
};

export const getTicketById = async (ticketId) => {
  const docRef = doc(ticketsCollection, ticketId);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    return {
      id: docSnap.id,
      ...docSnap.data()
    };
  }
  return null;
};

export const createTicket = async (ticketData) => {
  return await addDoc(ticketsCollection, ticketData);
};

export const updateTicket = async (ticketId, data) => {
  const docRef = doc(ticketsCollection, ticketId);
  await updateDoc(docRef, data);
};

// Message operations
export const getMessagesByTicketId = async (ticketId) => {
  const q = query(
    messagesCollection, 
    where('ticketId', '==', ticketId),
    orderBy('createdAt', 'asc')
  );
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
};

export const addMessage = async (messageData) => {
  return await addDoc(messagesCollection, messageData);
};

export const markMessagesAsRead = async (ticketId) => {
  const q = query(messagesCollection, where('ticketId', '==', ticketId));
  const querySnapshot = await getDocs(q);
  
  const batch = [];
  querySnapshot.docs.forEach(doc => {
    batch.push(updateDoc(doc.ref, { read: true }));
  });
  
  await Promise.all(batch);
}; 