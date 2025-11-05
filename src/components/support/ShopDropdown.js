import React, { useEffect, useState } from 'react';
import { Select, MenuItem, Box } from '@mui/material';

const ShopDropdown = ({ selectedShopId, onSelectShop }) => {
  const [shops, setShops] = useState([]);

  useEffect(() => {
    const fetchShops = async () => {
      console.log('Fetching shops list...');
      const res = await fetch('/api/support/tickets');
      const data = await res.json();
      const shopsList = data.shopIds || [];
      console.log('Available shops:', shopsList);
      setShops(shopsList);
    };
    fetchShops();
  }, []);

  return (
    <Box>
      <Select
        value={selectedShopId || ''}
        onChange={e => onSelectShop(e.target.value)}
        fullWidth
        size="small"
      >
        {shops.map(shopId => (
          <MenuItem key={shopId} value={shopId}>
            {shopId}
          </MenuItem>
        ))}
      </Select>
    </Box>
  );
};

export default ShopDropdown; 