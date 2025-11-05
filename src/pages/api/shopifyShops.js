import { adminShopifyDb } from '../../utils/firebaseAdmin';

let cachedShopifyCollections = null;

export default async function handler(req, res) {
  try {
    const { limit = 25, startAfter, search = '', shopId } = req.query;

    // 1. If shopId is present, return images for that shop
    if (shopId) {
      const shopRef = adminShopifyDb.collection(shopId);
      const snapshot = await shopRef.get();
      const docs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      let allImages = [];
      docs.forEach(doc => {
        if (Array.isArray(doc.images)) allImages.push(...doc.images);
        if (Array.isArray(doc.uploadedImages)) allImages.push(...doc.uploadedImages);
        if (Array.isArray(doc.selectedImages)) allImages.push(...doc.selectedImages);
      });
      return res.status(200).json({ images: allImages });
    }

    // 2. Get all shopify collections (cache if possible)
    if (!cachedShopifyCollections) {
      const allCollections = await adminShopifyDb.listCollections();
      cachedShopifyCollections = allCollections
        .map(col => col.id)
        .filter(name => name.endsWith('.myshopify.com'));
    }

    // 3. Search and paginate in memory
    let filtered = cachedShopifyCollections;
    if (search) {
      const searchLower = search.toLowerCase();
      filtered = filtered.filter(name => name.toLowerCase().includes(searchLower));
    }
    let startIdx = 0;
    if (startAfter) {
      startIdx = filtered.findIndex(name => name === startAfter) + 1;
    }
    const paginatedShops = filtered.slice(startIdx, startIdx + Number(limit));

    // 4. Return shop domains for current page
    const shops = paginatedShops.map(shopDomain => ({ shopDomain }));
    const lastShop = paginatedShops[paginatedShops.length - 1] || null;
    res.status(200).json({
      shops,
      lastDocId: lastShop
    });
  } catch (error) {
    cachedShopifyCollections = null;
    console.error(error);
    res.status(500).json({ error: error.message });
  }
} 