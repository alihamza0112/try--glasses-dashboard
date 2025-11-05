import React, { useEffect, useState } from 'react';
import EnhancedTable from '../components/tables/EnhancedTable';
import {
  Box,
  Modal,
  IconButton,
  Typography,
  Grid,
  Paper,
  CircularProgress,
  Button,
  TextField
} from '@mui/material';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import CloseIcon from '@mui/icons-material/Close';

const PAGE_SIZE = 25;

const columns = [
  { id: 'shopDomain', label: 'Shop Domain' },
  { id: 'planName', label: 'Plan Name' },
  { id: 'status', label: 'Status' },
  { id: 'next_payment_date', label: 'Next Payment' },
  { id: 'uninstalled', label: 'Uninstalled?' },
];

function ImagesGrid({ images, title, search, onImageClick }) {
  if (!images || images.length === 0) return null;
  const filtered = images.filter(img => {
    if (!search) return true;
    const alt = img.altText || '';
    const id = img.imageId || '';
    return alt.toLowerCase().includes(search.toLowerCase()) || id.toLowerCase().includes(search.toLowerCase());
  });
  return (
    <Box sx={{ mb: 2 }}>
      <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>{title} ({filtered.length})</Typography>
      <Grid container spacing={2}>
        {filtered.map((img, idx) => (
          <Grid item key={idx}>
            <Paper elevation={2} sx={{ p: 1 }}>
              <img
                src={img.imageSrc || img.imageURL || img.url || img}
                alt={img.altText || 'Image'}
                style={{ width: 100, height: 100, objectFit: 'cover', borderRadius: 8, cursor: 'pointer' }}
                onClick={() => onImageClick(img.imageSrc || img.imageURL || img.url || img)}
                tabIndex={0}
              />
              {img.altText && (
                <Typography variant="caption" display="block" align="center">{img.altText}</Typography>
              )}
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default function WordpressShopsPage() {
  const [shops, setShops] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalShop, setModalShop] = useState(null);
  const [imagesLoading, setImagesLoading] = useState(false);
  const [imagesData, setImagesData] = useState({});
  const [lastDocId, setLastDocId] = useState(null);
  const [prevDocIds, setPrevDocIds] = useState([]);
  const [page, setPage] = useState(0);
  const [search, setSearch] = useState('');
  const [tableSearch, setTableSearch] = useState('');

  // Fetch paginated shops
  const fetchShops = async (direction = 'next', customStartAfter = null) => {
    setLoading(true);
    let url = `/api/wordpressShops?limit=${PAGE_SIZE}`;
    if (direction === 'next' && lastDocId) url += `&startAfter=${lastDocId}`;
    if (direction === 'prev' && prevDocIds.length > 1) url += `&startAfter=${prevDocIds[prevDocIds.length - 2]}`;
    if (customStartAfter) url += `&startAfter=${customStartAfter}`;
    const res = await fetch(url);
    const data = await res.json();
    setShops(data.shops || []);
    setLastDocId(data.lastDocId || null);
    setLoading(false);
    if (direction === 'next') setPrevDocIds(prev => [...prev, data.lastDocId]);
    if (direction === 'prev') setPrevDocIds(prev => prev.slice(0, -1));
  };

  useEffect(() => {
    fetchShops('next');
    // eslint-disable-next-line
  }, []);

  // Open modal and fetch images
  const handleModalOpen = async (shopDomain) => {
    setModalShop(shopDomain);
    setModalOpen(true);
    if (!imagesData[shopDomain]) {
      setImagesLoading(true);
      const res = await fetch(`/api/wordpressShops?shopId=${shopDomain}`);
      const data = await res.json();
      setImagesData(prev => ({ ...prev, [shopDomain]: data }));
      setImagesLoading(false);
    }
  };
  const handleModalClose = () => {
    setModalOpen(false);
    setModalShop(null);
    setSearch('');
  };

  // Table data with modal action
  const tableData = shops.map(shop => {
    const subscription = shop.subscription || {};
    const uninstall = shop.uninstall || {};
    return {
      shopDomain: shop.shopDomain,
      planName: subscription.planName || '-',
      status: subscription.status || '-',
      next_payment_date: subscription.next_payment_date || '-',
      uninstalled: uninstall.uninstall !== undefined ? String(uninstall.uninstall) : '-',
      Action: (
        <IconButton
          aria-label="show images"
          size="small"
          onClick={() => handleModalOpen(shop.shopDomain)}
        >
          <KeyboardArrowDownIcon />
        </IconButton>
      )
    };
  });

  // Filter table data by tableSearch
  const filteredTableData = tableData.filter(row => {
    if (!tableSearch) return true;
    const searchVal = tableSearch.toLowerCase();
    return (
      row.shopDomain.toLowerCase().includes(searchVal) ||
      row.planName.toLowerCase().includes(searchVal) ||
      row.status.toLowerCase().includes(searchVal)
    );
  });

  // Open image in new tab
  const handleImageClick = (url) => {
    if (url) window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 700, color: '#6C5CE7' }}>
        WordPress Shops
      </Typography>
      <TextField
        label="Search shops"
        variant="outlined"
        size="small"
        value={tableSearch}
        onChange={e => setTableSearch(e.target.value)}
        sx={{ mb: 2, width: 350 }}
      />
      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <CircularProgress />
        </Box>
      ) : (
        <>
          <EnhancedTable data={filteredTableData} columns={columns} title="WordPress Shops" rowsPerPageDefault={25} />
          {/* Pagination controls */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2 }}>
            <Button
              variant="contained"
              color="secondary"
              disabled={prevDocIds.length <= 1}
              onClick={() => {
                setPage(p => Math.max(0, p - 1));
                fetchShops('prev');
              }}
            >
              Previous
            </Button>
            <Button
              variant="contained"
              color="primary"
              disabled={!lastDocId || shops.length < PAGE_SIZE}
              onClick={() => {
                setPage(p => p + 1);
                fetchShops('next');
              }}
            >
              Next
            </Button>
          </Box>
          {/* Modal for images */}
          <Modal
            open={modalOpen}
            onClose={handleModalClose}
            aria-labelledby="shop-images-modal"
            aria-describedby="shop-images-modal-description"
          >
            <Box
              sx={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: { xs: '95vw', sm: 800 },
                maxHeight: '90vh',
                bgcolor: 'background.paper',
                boxShadow: 24,
                borderRadius: 3,
                p: 3,
                outline: 'none',
                overflow: 'auto',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  Images for {modalShop}
                </Typography>
                <IconButton onClick={handleModalClose}>
                  <CloseIcon />
                </IconButton>
              </Box>
              <TextField
                label="Search images"
                variant="outlined"
                size="small"
                value={search}
                onChange={e => setSearch(e.target.value)}
                sx={{ mb: 2 }}
                fullWidth
              />
              {imagesLoading ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                  <CircularProgress />
                </Box>
              ) : (
                <Box sx={{ overflowY: 'auto', flex: 1, minHeight: 200, maxHeight: '60vh', pr: 1 }}>
                  <ImagesGrid
                    images={imagesData[modalShop]?.uploadedImages}
                    title="Uploaded Images"
                    search={search}
                    onImageClick={handleImageClick}
                  />
                  <ImagesGrid
                    images={imagesData[modalShop]?.selectedImages}
                    title="Selected Images"
                    search={search}
                    onImageClick={handleImageClick}
                  />
                </Box>
              )}
            </Box>
          </Modal>
        </>
      )}
    </Box>
  );
} 