import { adminSupportDb } from '../../../utils/firebaseAdmin';

export default async function handler(req, res) {
  try {
    const { shopId, limit = 25, startAfter } = req.query;
    const ticketsRef = adminSupportDb.collection('tickets');

    if (!shopId) {
      // Get all unique shopIds for dropdown
      const snapshot = await ticketsRef.get();
      console.log(snapshot.docs.map(doc => doc.data()));
      const shopIds = Array.from(new Set(snapshot.docs.map(doc => doc.data().shopId).filter(Boolean)));
      return res.status(200).json({ shopIds });
    }

    // Get tickets for a specific shopId, with pagination
    let query = ticketsRef.where('shopId', '==', shopId);
    
    // Remove orderBy temporarily to avoid index requirement
    // TODO: Create Firestore index for shopId + createdAt ordering
    
    if (startAfter) {
      const lastDoc = await ticketsRef.doc(startAfter).get();
      if (lastDoc.exists) {
        query = query.startAfter(lastDoc);
      }
    }
    query = query.limit(Number(limit));
    const snapshot = await query.get();
    
    // Map tickets with correct field structure
    const tickets = snapshot.docs.map(doc => ({ 
      ticketId: doc.id,  // Use document ID as ticketId
      id: doc.id,        // Keep id for backward compatibility
      ...doc.data() 
    }));
    
    // Sort by createdAt on the client side for now
    tickets.sort((a, b) => {
      const dateA = a.createdAt?.toDate ? a.createdAt.toDate() : new Date(a.createdAt);
      const dateB = b.createdAt?.toDate ? b.createdAt.toDate() : new Date(b.createdAt);
      return dateB - dateA; // Most recent first
    });
    
    const lastVisible = snapshot.docs[snapshot.docs.length - 1];
    res.status(200).json({
      tickets,
      lastDocId: lastVisible ? lastVisible.id : null
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
} 