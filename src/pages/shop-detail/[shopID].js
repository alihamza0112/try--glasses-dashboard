import React from 'react';
import { useRouter } from 'next/router';
import { shopsData } from '../../data/shopsData.js';
import ShopDetail from '../../components/ShopDetail';
import SupportChatPanel from '../../components/support/SupportChatPanel';

const ShopDetailPage = () => {
  const router = useRouter();
  const { shopID } = router.query;
  const shop = shopsData.find(s => s.shopID === shopID);

  return (
    <>
      <ShopDetail shop={shop} />
      <div style={{ marginTop: 32 }}>
        <SupportChatPanel shopId={shopID} />
      </div>
    </>
  );
};

export default ShopDetailPage; 