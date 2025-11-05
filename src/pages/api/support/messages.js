import { adminSupportDb } from '../../../utils/firebaseAdmin';

export default async function handler(req, res) {
  try {
    if (req.method === 'GET') {
      const { ticketId } = req.query;
      if (!ticketId) return res.status(400).json({ error: 'ticketId is required' });
      const messagesRef = adminSupportDb.collection('tickets').doc(ticketId).collection('messages');
      const snapshot = await messagesRef.get();
      const messages = snapshot.docs.map(doc => ({ 
        messageId: doc.id,
        id: doc.id,
        ...doc.data() 
      }));
      
      // Sort by createdAt on the client side
      messages.sort((a, b) => {
        const dateA = a.createdAt?.toDate ? a.createdAt.toDate() : new Date(a.createdAt);
        const dateB = b.createdAt?.toDate ? b.createdAt.toDate() : new Date(b.createdAt);
        return dateA - dateB; // Chronological order for messages
      });
      return res.status(200).json({ messages });
    }
    if (req.method === 'POST') {
      const { ticketId, message } = req.body;
      if (!ticketId || !message) return res.status(400).json({ error: 'ticketId and message are required' });
      const messagesRef = adminSupportDb.collection('tickets').doc(ticketId).collection('messages');
      const docRef = await messagesRef.add({ ...message, createdAt: new Date() });
      return res.status(200).json({ id: docRef.id });
    }
    res.status(405).json({ error: 'Method not allowed' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
} 