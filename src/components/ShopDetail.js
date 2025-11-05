import React, { useState, useRef, useMemo, useCallback } from 'react';
import { Box, Typography, Card, CardContent, Grid, Chip, Divider, Button, CardMedia, Stack, Container, Paper, TextField, IconButton, Popover, Modal } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import InventoryIcon from '@mui/icons-material/Inventory';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import CloseIcon from '@mui/icons-material/Close';
import { useRouter } from 'next/router';

// Shop Header Component
const ShopHeader = ({ shop, onBack }) => (
  <Card sx={{ mb: 4, borderRadius: 4, boxShadow: 6, background: 'linear-gradient(120deg, #f8faff 60%, #e5e0fa 100%)', border: '1px solid #ece9f7' }}>
    <CardContent>
      <Typography variant="h3" sx={{ fontWeight: 'bold', color: '#6C5CE7', mb: 2, letterSpacing: 1 }}>
        {shop.shopName}
      </Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6} md={4}>
          <Typography variant="subtitle2" color="text.secondary">Shop ID</Typography>
          <Typography sx={{ fontWeight: 600 }}>{shop.shopID}</Typography>
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <Typography variant="subtitle2" color="text.secondary">Source</Typography>
          <Chip label={shop.source} color="primary" sx={{ fontWeight: 600, fontSize: 15 }} />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <Typography variant="subtitle2" color="text.secondary">Status</Typography>
          <Chip 
            label={shop.status} 
            color={shop.status === 'active' ? 'success' : shop.status === 'inactive' ? 'default' : 'warning'} 
            sx={{ fontWeight: 600, fontSize: 15 }} 
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <Typography variant="subtitle2" color="text.secondary">Created At</Typography>
          <Typography>{shop.createdAt}</Typography>
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <Typography variant="subtitle2" color="text.secondary">Updated</Typography>
          <Typography>{shop.updated}</Typography>
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <Typography variant="subtitle2" color="text.secondary">Shop URL</Typography>
          <a href={shop.shopURL} target="_blank" rel="noopener noreferrer" style={{ color: '#6C5CE7', textDecoration: 'underline', fontWeight: 600 }}>
            {shop.shopURL}
          </a>
        </Grid>
      </Grid>
    </CardContent>
  </Card>
);

// Dummy jacket images for overlay (use working placeholder images)
const jacketImagesList = [
  'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=400&q=80',
];

// Large modal for all jacket images
const JacketGalleryModal = ({ open, onClose, images }) => (
  <Modal open={open} onClose={onClose}>
    <Box
      sx={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: { xs: '95vw', sm: 600, md: 800 },
        maxWidth: '98vw',
        maxHeight: '90vh',
        bgcolor: 'background.paper',
        borderRadius: 4,
        boxShadow: 24,
        p: 4,
        outline: 'none',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <IconButton
        size="large"
        onClick={onClose}
        sx={{ position: 'absolute', top: 16, right: 16, zIndex: 11, background: '#fff', boxShadow: 2 }}
      >
        <CloseIcon fontSize="large" sx={{ color: '#6C5CE7' }} />
      </IconButton>
      <Typography variant="h5" sx={{ fontWeight: 700, color: '#6C5CE7', mb: 3, textAlign: 'center' }}>
        All Jacket Images
      </Typography>
      <Box
        sx={{
          flex: 1,
          overflowY: 'auto',
          display: 'grid',
          gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(3, 1fr)', md: 'repeat(4, 1fr)' },
          gap: 3,
          p: 2,
        }}
      >
        {images.map((img, idx) => (
          <Card key={idx} sx={{ borderRadius: 2, boxShadow: 2, p: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <CardMedia
              component="img"
              image={img}
              alt={`Jacket ${idx + 1}`}
              sx={{ width: 100, height: 100, objectFit: 'cover', borderRadius: 2, mb: 1 }}
            />
            <Typography variant="caption" sx={{ color: '#6C5CE7', fontWeight: 600 }}>
              Jacket {idx + 1}
            </Typography>
          </Card>
        ))}
      </Box>
    </Box>
  </Modal>
);

// Overlay component for jacket images (single image slider)
const JacketOverlay = ({ images, onClose }) => {
  const [current, setCurrent] = useState(0);
  const handleNext = () => setCurrent((prev) => (prev + 1) % images.length);
  const handlePrev = () => setCurrent((prev) => (prev - 1 + images.length) % images.length);
  return (
    <Box
      sx={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        bgcolor: 'rgba(255,255,255,1)',
        borderRadius: 2,
        boxShadow: 6,
        zIndex: 10,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        m: 0,
        p: 0,
        overflow: 'hidden',
      }}
    >
      <IconButton
        size="small"
        onClick={onClose}
        sx={{ position: 'absolute', top: 8, right: 8, zIndex: 11, background: '#fff', boxShadow: 2 }}
      >
        <CloseIcon fontSize="small" sx={{ color: '#6C5CE7' }} />
      </IconButton>
      <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flex: 1 }}>
        <Typography variant="h6" sx={{ fontWeight: 700, color: '#6C5CE7', mb: 1, width: '100%', textAlign: 'center' }}>
          Jacket Image {current + 1} / {images.length}
        </Typography>
        <Box sx={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2, width: '100%' }}>
          <IconButton
            size="small"
            onClick={handlePrev}
            sx={{ position: 'absolute', left: 0, zIndex: 12, background: '#fff', boxShadow: 1, top: '50%', transform: 'translateY(-50%)' }}
          >
            <ArrowBackIosIcon fontSize="small" sx={{ color: '#6C5CE7' }} />
          </IconButton>
          <Card sx={{ borderRadius: 2, boxShadow: 1, p: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', mx: 'auto' }}>
            <CardMedia
              component="img"
              image={images[current]}
              alt={`Jacket ${current + 1}`}
              sx={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 1, mb: 1 }}
            />
          </Card>
          <IconButton
            size="small"
            onClick={handleNext}
            sx={{ position: 'absolute', right: 0, zIndex: 12, background: '#fff', boxShadow: 1, top: '50%', transform: 'translateY(-50%)' }}
          >
            <ArrowForwardIosIcon fontSize="small" sx={{ color: '#6C5CE7' }} />
          </IconButton>
        </Box>
      </Box>
    </Box>
  );
};

// Product card component
const ProductCard = ({ item, index, hovered, setHovered, overlayIndex, setOverlayIndex, onViewMore }) => (
  <Box sx={{ position: 'relative', width: '100%', maxWidth: 200 }}>
    <Card 
      sx={{ 
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        borderRadius: 2,
        boxShadow: 2,
        border: '1px solid #ece9f7',
        minHeight: 160,
        width: '100%',
        backgroundColor: 'white',
        position: 'relative',
      }}
      onMouseEnter={() => setHovered(index)}
      onMouseLeave={() => setHovered(null)}
    >
      <Box sx={{ position: 'relative' }}>
        <CardMedia
          component="img"
          height="120"
          image={item.img}
          alt={item.name}
          sx={{ 
            objectFit: 'cover', 
            width: '100%', 
            borderTopLeftRadius: 8, 
            borderTopRightRadius: 8,
          }}
        />
        {/* Show arrow on hover, open overlay on click */}
        {hovered === index && (
          <IconButton
            size="small"
            sx={{
              position: 'absolute',
              top: 8,
              right: 8,
              background: '#fff',
              boxShadow: 2,
              '&:hover': { background: '#ece9f7' },
              zIndex: 2
            }}
            onClick={() => setOverlayIndex(index)}
          >
            <ArrowForwardIosIcon fontSize="small" sx={{ color: '#6C5CE7' }} />
          </IconButton>
        )}
        {/* Overlay modal above the card, same size as card */}
        {overlayIndex === index && (
          <JacketOverlay images={jacketImagesList} onClose={() => setOverlayIndex(null)} />
        )}
      </Box>
      <CardContent sx={{ p: 1.5, backgroundColor: 'white' }}>
        <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#6C5CE7', mb: 0.5 }} noWrap>
          {item.name}
        </Typography>
        <Typography variant="caption" color="text.secondary" sx={{ fontSize: 12 }}>
          {item.content}
        </Typography>
        <Button
          variant="contained"
          fullWidth
          sx={{
            mt: 1.5,
            background: 'linear-gradient(90deg, #6C5CE7 0%, #a29bfe 100%)',
            color: '#fff',
            borderRadius: 2,
            fontWeight: 700,
            textTransform: 'none',
            fontSize: 16,
            letterSpacing: 1,
            boxShadow: 3,
            py: 1,
            transition: 'background 0.3s',
            '&:hover': {
              background: 'linear-gradient(90deg, #a29bfe 0%, #6C5CE7 100%)',
              color: '#fff',
            },
          }}
          onClick={onViewMore}
        >
          View More
        </Button>
      </CardContent>
    </Card>
  </Box>
);

// ShopImages component (main grid and search)
const ShopImages = ({ shopType }) => {
  const [search, setSearch] = useState('');
  const [hovered, setHovered] = useState(null);
  const [overlayIndex, setOverlayIndex] = useState(null);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const containerRef = useRef(null);

  // Memoize filtered items
  const filtered = useMemo(() => {
    const images = shopType?.toLowerCase().includes('stylish') || shopType?.toLowerCase().includes('apparel')
      ? [
        '/Fashion Images/vecteezy_portrait-of-a-stylish-woman-in-a-white-hat-and-glasses_59278612.jpeg',
        '/Fashion Images/vecteezy_elegant-fashion-pose-studio-portrait-photography-warm_62448023.jpeg',
        '/Fashion Images/vecteezy_elegant-fashion-moment-of-a-model-in-a-flowing-white-dress_62448240.jpeg',
        '/Fashion Images/vecteezy_artistic-fashion-mannequin-display-minimalist-studio_65469178.jpeg',
        '/Fashion Images/elements-fashion-designing-studio.jpg',
        '/Fashion Images/front-view-dress-form-with-measuring-tape.jpg',
        '/Fashion Images/mannequin-with-tape-measure.jpg',
        '/Fashion Images/portrait-fashionable-robot.jpg',
      ]
      : jacketImagesList;
    const dummyNames = images.map((_, i) => shopType?.toLowerCase().includes('stylish') ? `Fashion Image ${i + 1}` : `Jacket Image ${i + 1}`);
    return images
      .map((img, i) => ({ img, name: dummyNames[i], content: 'This is a stylish item. Add your own description here.' }))
      .filter(item => item.name.toLowerCase().includes(search.toLowerCase()));
  }, [shopType, search]);

  return (
    <Box sx={{ mt: 4, width: '100%', position: 'relative' }}>
      <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#6C5CE7', mb: 3, letterSpacing: 1 }}>
        Shop Gallery
      </Typography>
      <Typography variant="h5" sx={{ fontWeight: 600, color: '#6C5CE7', mb: 2 }}>
        {shopType}
      </Typography>
      <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
        <TextField
          label="Search Image Name"
          variant="outlined"
          size="small"
          sx={{ width: 320, background: '#fff', borderRadius: 1 }}
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </Box>
      <Box 
        ref={containerRef}
        sx={{ 
          width: '100%',
          maxWidth: 1200,
          mx: 'auto',
          position: 'relative',
          backgroundColor: '#ffffff',
          borderRadius: 3,
          boxShadow: 3,
          overflow: 'hidden'
        }}
      >
        <Box
          sx={{
            overflowX: 'auto',
            overflowY: 'hidden',
            padding: '20px',
            '&::-webkit-scrollbar': {
              height: '8px',
            },
            '&::-webkit-scrollbar-track': {
              backgroundColor: '#f1f1f1',
              borderRadius: '4px',
            },
            '&::-webkit-scrollbar-thumb': {
              backgroundColor: '#6C5CE7',
              borderRadius: '4px',
              '&:hover': {
                backgroundColor: '#5046c7',
              },
            },
          }}
        >
          <Box sx={{ minWidth: '100%' }}>
            <Grid 
              container 
              spacing={4} 
              sx={{ 
                position: 'relative',
                margin: '0 !important',
                width: '100%',
              }}
            >
              {filtered.map((item, index) => (
                <Grid 
                  item 
                  xs={12} 
                  sm={6} 
                  md={4} 
                  key={index}
                  sx={{
                    padding: '12px !important',
                    position: 'relative',
                    display: 'flex',
                    justifyContent: 'center',
                  }}
                >
                  <ProductCard
                    item={item}
                    index={index}
                    hovered={hovered}
                    setHovered={setHovered}
                    overlayIndex={overlayIndex}
                    setOverlayIndex={setOverlayIndex}
                    onViewMore={() => setGalleryOpen(true)}
                  />
                </Grid>
              ))}
            </Grid>
          </Box>
        </Box>
        <JacketGalleryModal open={galleryOpen} onClose={() => setGalleryOpen(false)} images={jacketImagesList} />
      </Box>
    </Box>
  );
};

// Main ShopDetail Component
const ShopDetail = ({ shop }) => {
  const router = useRouter();
  if (!shop) return <Typography color="error">Shop not found.</Typography>;

  return (
    <Box sx={{ p: { xs: 1, sm: 3, md: 5 }, maxWidth: 1200, mx: 'auto' }}>
      <Button
        variant="contained"
        startIcon={<ArrowBackIcon />}
        onClick={() => router.push('/shop')}
        sx={{ 
          mb: 3, 
          background: 'linear-gradient(90deg, #6C5CE7 0%, #a29bfe 100%)', 
          color: '#fff', 
          borderRadius: 3, 
          fontWeight: 600, 
          textTransform: 'none', 
          boxShadow: 2, 
          '&:hover': { 
            background: 'linear-gradient(90deg, #a29bfe 0%, #6C5CE7 100%)' 
          } 
        }}
      >
        Back to Shop Table
      </Button>

      <ShopHeader shop={shop} />

      <Divider sx={{ mb: 3 }} />
      
      <ShopImages shopType={shop.shopName} />

      {/* Removed Products section and product cards */}
    </Box>
  );
};

export default ShopDetail; 