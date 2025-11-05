import { adminDb } from '../../utils/firebaseAdmin';

let cachedShopCollections = null;

export default async function handler(req, res) {
  try {
    const { limit = 25, startAfter, search = '', shopId } = req.query;

    // 1. If shopId is present, return images for that shop
    if (shopId) {
      const shopRef = adminDb.collection(shopId);
      const snapshot = await shopRef.get();
      const docs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      let uploadedImages = [];
      let selectedImages = [];
      docs.forEach(doc => {
        if (Array.isArray(doc.uploadedImages)) uploadedImages.push(...doc.uploadedImages);
        if (Array.isArray(doc.selectedImages)) selectedImages.push(...doc.selectedImages);
      });
      return res.status(200).json({ uploadedImages, selectedImages });
    }

    // 2. Get all shop collections (cache if possible)
    if (!cachedShopCollections) {
      const allCollections = await adminDb.listCollections();
      cachedShopCollections = allCollections
        .map(col => col.id)
        .filter(name => name !== 'Subscriptions' && name !== 'Uninstall');
    }

    // 3. Search and paginate in memory
    let filtered = cachedShopCollections;
    if (search) {
      const searchLower = search.toLowerCase();
      filtered = filtered.filter(name => name.toLowerCase().includes(searchLower));
    }
    let startIdx = 0;
    if (startAfter) {
      startIdx = filtered.findIndex(name => name === startAfter) + 1;
    }
    const paginatedShops = filtered.slice(startIdx, startIdx + Number(limit));

    // 4. Fetch subscription/uninstall status for current page
    const shops = await Promise.all(
      paginatedShops.map(async (shopDomain) => {
        const subDoc = await adminDb.collection('Subscriptions').doc(shopDomain).get();
        const subscription = subDoc.exists ? subDoc.data() : null;
        const uninstallDoc = await adminDb.collection('Uninstall').doc(shopDomain).get();
        const uninstall = uninstallDoc.exists ? uninstallDoc.data() : null;
        return {
          shopDomain,
          subscription,
          uninstall,
        };
      })
    );
    const lastShop = paginatedShops[paginatedShops.length - 1] || null;
    res.status(200).json({
      shops,
      lastDocId: lastShop
    });
  } catch (error) {
    cachedShopCollections = null;
    console.error(error);
    res.status(500).json({ error: error.message });
  }
} 