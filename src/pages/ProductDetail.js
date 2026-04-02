import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Container,
  Grid,
  Typography,
  Button,
  Rating,
  Box,
  Chip,
  IconButton,
  TextField,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Breadcrumbs,
  Card,
  CardMedia,
  CardContent,
  Divider,
} from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';
import AutorenewOutlinedIcon from '@mui/icons-material/AutorenewOutlined';
import products from '../data/products';
import { useCart } from '../data/CartContext';

const hudaPink = '#e8b4b8';
const secondary = '#c9a96e';
const primary = '#1a1a1a';

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart, toggleWishlist, isInWishlist } = useCart();

  const product = products.find((p) => p.id === parseInt(id));
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [expandedAccordion, setExpandedAccordion] = useState('details');

  // Get 4 related products from same category, excluding current product
  const relatedProducts = useMemo(() => {
    if (!product) return [];
    const sameCategory = products.filter(
      (p) => p.category === product.category && p.id !== product.id
    );
    const others = products.filter(
      (p) => p.category !== product.category && p.id !== product.id
    );
    const combined = [...sameCategory, ...others];
    return combined.slice(0, 4);
  }, [product]);

  if (!product) {
    return (
      <Container maxWidth="lg" sx={{ py: 8, textAlign: 'center' }}>
        <Typography variant="h4" sx={{ color: primary, fontWeight: 700, mb: 2 }}>
          Product Not Found
        </Typography>
        <Typography variant="body1" sx={{ color: '#777', mb: 4 }}>
          The product you're looking for doesn't exist or has been removed.
        </Typography>
        <Button
          component={Link}
          to="/shop"
          variant="contained"
          sx={{
            backgroundColor: primary,
            color: '#fff',
            textTransform: 'none',
            fontWeight: 600,
            borderRadius: 2,
            px: 4,
            py: 1.5,
            '&:hover': { backgroundColor: secondary, color: primary },
          }}
        >
          Back to Shop
        </Button>
      </Container>
    );
  }

  const allImages = product.images && product.images.length > 0 ? product.images : [product.image];

  const handleQuantityChange = (delta) => {
    setQuantity((prev) => Math.max(1, prev + delta));
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  const handleAccordionChange = (panel) => (event, isExpanded) => {
    setExpandedAccordion(isExpanded ? panel : false);
  };

  return (
    <Box sx={{ backgroundColor: '#faf9f7', minHeight: '100vh' }}>
      <Container maxWidth="lg" sx={{ py: 4 }}>
        {/* Breadcrumbs */}
        <Breadcrumbs
          separator={<NavigateNextIcon fontSize="small" sx={{ color: '#ccc' }} />}
          sx={{ mb: 4 }}
        >
          <Link
            to="/"
            style={{
              textDecoration: 'none',
              color: '#999',
              fontSize: '0.875rem',
              fontWeight: 500,
            }}
          >
            Home
          </Link>
          <Link
            to="/shop"
            style={{
              textDecoration: 'none',
              color: '#999',
              fontSize: '0.875rem',
              fontWeight: 500,
            }}
          >
            Shop
          </Link>
          <Typography
            variant="body2"
            sx={{ color: primary, fontWeight: 600, fontSize: '0.875rem' }}
          >
            {product.name}
          </Typography>
        </Breadcrumbs>

        {/* Main Product Section */}
        <Grid container spacing={5}>
          {/* Image Gallery */}
          <Grid item xs={12} md={6}>
            <Box sx={{ position: 'sticky', top: 100 }}>
              {/* Main Image */}
              <Box
                sx={{
                  borderRadius: 3,
                  overflow: 'hidden',
                  mb: 2,
                  backgroundColor: '#fff',
                  boxShadow: '0 2px 16px rgba(0,0,0,0.06)',
                  position: 'relative',
                }}
              >
                {product.badge && (
                  <Chip
                    label={product.badge}
                    size="small"
                    sx={{
                      position: 'absolute',
                      top: 16,
                      left: 16,
                      zIndex: 2,
                      backgroundColor:
                        product.badge === 'New'
                          ? hudaPink
                          : product.badge === 'Bestseller'
                          ? secondary
                          : product.badge === 'Limited Edition'
                          ? primary
                          : 'rgba(232, 180, 184, 0.9)',
                      color: product.badge === 'Limited Edition' ? '#fff' : primary,
                      fontWeight: 700,
                      fontSize: '0.75rem',
                      letterSpacing: '0.03em',
                    }}
                  />
                )}
                <Box
                  component="img"
                  src={allImages[selectedImage]}
                  alt={product.name}
                  sx={{
                    width: '100%',
                    height: { xs: 350, sm: 450, md: 500 },
                    objectFit: 'cover',
                    display: 'block',
                    transition: 'transform 0.4s ease',
                    '&:hover': {
                      transform: 'scale(1.05)',
                    },
                  }}
                />
              </Box>

              {/* Thumbnails */}
              <Box sx={{ display: 'flex', gap: 1.5, justifyContent: 'center' }}>
                {allImages.map((img, index) => (
                  <Box
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    sx={{
                      width: 72,
                      height: 72,
                      borderRadius: 2,
                      overflow: 'hidden',
                      cursor: 'pointer',
                      border:
                        selectedImage === index
                          ? `2px solid ${secondary}`
                          : '2px solid transparent',
                      opacity: selectedImage === index ? 1 : 0.6,
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        opacity: 1,
                      },
                    }}
                  >
                    <Box
                      component="img"
                      src={img}
                      alt={`${product.name} view ${index + 1}`}
                      sx={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                      }}
                    />
                  </Box>
                ))}
              </Box>
            </Box>
          </Grid>

          {/* Product Info */}
          <Grid item xs={12} md={6}>
            <Box>
              {/* Name */}
              <Typography
                variant="h4"
                sx={{
                  fontWeight: 800,
                  color: primary,
                  mb: 1,
                  letterSpacing: '0.01em',
                  lineHeight: 1.2,
                }}
              >
                {product.name}
              </Typography>

              {/* Shade */}
              {product.shade && (
                <Typography
                  variant="body1"
                  sx={{ color: '#888', mb: 2, fontStyle: 'italic' }}
                >
                  Shade: {product.shade}
                </Typography>
              )}

              {/* Rating & Reviews */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2.5 }}>
                <Rating
                  value={product.rating}
                  precision={0.1}
                  readOnly
                  sx={{ color: secondary }}
                />
                <Typography variant="body2" sx={{ color: '#777', fontWeight: 500 }}>
                  {product.rating} ({product.reviews.toLocaleString()} reviews)
                </Typography>
              </Box>

              {/* Price */}
              <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1.5, mb: 3 }}>
                <Typography
                  variant="h4"
                  sx={{ fontWeight: 800, color: primary }}
                >
                  ${product.price.toFixed(2)}
                </Typography>
                {product.originalPrice > product.price && (
                  <>
                    <Typography
                      variant="h6"
                      sx={{ textDecoration: 'line-through', color: '#bbb' }}
                    >
                      ${product.originalPrice.toFixed(2)}
                    </Typography>
                    <Chip
                      label={`-${Math.round(
                        ((product.originalPrice - product.price) / product.originalPrice) * 100
                      )}%`}
                      size="small"
                      sx={{
                        backgroundColor: hudaPink,
                        color: primary,
                        fontWeight: 700,
                        fontSize: '0.75rem',
                      }}
                    />
                  </>
                )}
              </Box>

              <Divider sx={{ mb: 3 }} />

              {/* Description */}
              <Typography
                variant="body1"
                sx={{ color: '#555', lineHeight: 1.8, mb: 3 }}
              >
                {product.description}
              </Typography>

              <Divider sx={{ mb: 3 }} />

              {/* Quantity Selector */}
              <Box sx={{ mb: 3 }}>
                <Typography
                  variant="subtitle2"
                  sx={{ fontWeight: 700, color: primary, mb: 1.5, textTransform: 'uppercase', letterSpacing: '0.05em' }}
                >
                  Quantity
                </Typography>
                <Box
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    border: '1px solid #ddd',
                    borderRadius: 2,
                    overflow: 'hidden',
                  }}
                >
                  <IconButton
                    onClick={() => handleQuantityChange(-1)}
                    disabled={quantity <= 1}
                    sx={{
                      borderRadius: 0,
                      px: 2,
                      py: 1.2,
                      color: primary,
                      '&:hover': { backgroundColor: '#f5f5f5' },
                    }}
                  >
                    <RemoveIcon fontSize="small" />
                  </IconButton>
                  <TextField
                    value={quantity}
                    size="small"
                    inputProps={{
                      readOnly: true,
                      style: {
                        textAlign: 'center',
                        width: 40,
                        fontWeight: 700,
                        color: primary,
                      },
                    }}
                    sx={{
                      '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
                    }}
                  />
                  <IconButton
                    onClick={() => handleQuantityChange(1)}
                    sx={{
                      borderRadius: 0,
                      px: 2,
                      py: 1.2,
                      color: primary,
                      '&:hover': { backgroundColor: '#f5f5f5' },
                    }}
                  >
                    <AddIcon fontSize="small" />
                  </IconButton>
                </Box>
              </Box>

              {/* Action Buttons */}
              <Box sx={{ display: 'flex', gap: 1.5, mb: 3 }}>
                <Button
                  variant="contained"
                  fullWidth
                  size="large"
                  startIcon={<ShoppingCartIcon />}
                  onClick={handleAddToCart}
                  sx={{
                    backgroundColor: primary,
                    color: '#fff',
                    textTransform: 'none',
                    fontWeight: 700,
                    borderRadius: 2,
                    py: 1.8,
                    fontSize: '1rem',
                    letterSpacing: '0.02em',
                    '&:hover': {
                      backgroundColor: secondary,
                      color: primary,
                    },
                  }}
                >
                  Add to Cart
                </Button>
                <IconButton
                  onClick={() => toggleWishlist(product)}
                  sx={{
                    border: '1px solid #ddd',
                    borderRadius: 2,
                    px: 2.5,
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      borderColor: hudaPink,
                      backgroundColor: 'rgba(232, 180, 184, 0.08)',
                    },
                  }}
                >
                  {isInWishlist(product.id) ? (
                    <FavoriteIcon sx={{ color: '#e74c6f', fontSize: 24 }} />
                  ) : (
                    <FavoriteBorderIcon sx={{ color: '#999', fontSize: 24 }} />
                  )}
                </IconButton>
              </Box>

              {/* Shipping Info Badges */}
              <Box
                sx={{
                  display: 'flex',
                  gap: 2,
                  mb: 4,
                  flexWrap: 'wrap',
                }}
              >
                {[
                  { icon: <LocalShippingOutlinedIcon />, text: 'Free Shipping' },
                  { icon: <VerifiedOutlinedIcon />, text: '100% Authentic' },
                  { icon: <AutorenewOutlinedIcon />, text: '30-Day Returns' },
                ].map((item, i) => (
                  <Box
                    key={i}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 0.8,
                      color: '#888',
                    }}
                  >
                    {React.cloneElement(item.icon, { sx: { fontSize: 18, color: secondary } })}
                    <Typography variant="caption" sx={{ fontWeight: 500 }}>
                      {item.text}
                    </Typography>
                  </Box>
                ))}
              </Box>

              {/* Accordions */}
              <Box>
                <Accordion
                  expanded={expandedAccordion === 'details'}
                  onChange={handleAccordionChange('details')}
                  elevation={0}
                  sx={{
                    border: '1px solid #eee',
                    borderRadius: '8px !important',
                    mb: 1.5,
                    '&::before': { display: 'none' },
                  }}
                >
                  <AccordionSummary
                    expandIcon={<ExpandMoreIcon sx={{ color: primary }} />}
                    sx={{ px: 2.5 }}
                  >
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, color: primary }}>
                      Product Details
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails sx={{ px: 2.5, pb: 2.5 }}>
                    <Box component="ul" sx={{ pl: 2, m: 0, color: '#666' }}>
                      <li>
                        <Typography variant="body2" sx={{ mb: 0.5 }}>
                          Category: {product.category}
                        </Typography>
                      </li>
                      <li>
                        <Typography variant="body2" sx={{ mb: 0.5 }}>
                          Shade: {product.shade}
                        </Typography>
                      </li>
                      <li>
                        <Typography variant="body2" sx={{ mb: 0.5 }}>
                          {product.inStock ? 'In Stock' : 'Out of Stock'}
                        </Typography>
                      </li>
                      <li>
                        <Typography variant="body2">
                          Cruelty-free and vegan-friendly
                        </Typography>
                      </li>
                    </Box>
                  </AccordionDetails>
                </Accordion>

                <Accordion
                  expanded={expandedAccordion === 'howToUse'}
                  onChange={handleAccordionChange('howToUse')}
                  elevation={0}
                  sx={{
                    border: '1px solid #eee',
                    borderRadius: '8px !important',
                    mb: 1.5,
                    '&::before': { display: 'none' },
                  }}
                >
                  <AccordionSummary
                    expandIcon={<ExpandMoreIcon sx={{ color: primary }} />}
                    sx={{ px: 2.5 }}
                  >
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, color: primary }}>
                      How to Use
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails sx={{ px: 2.5, pb: 2.5 }}>
                    <Typography variant="body2" sx={{ color: '#666', lineHeight: 1.8 }}>
                      Apply directly to desired area. For best results, build coverage
                      gradually. Can be used alone or layered with other Huda Beauty products
                      for a complete look.
                    </Typography>
                  </AccordionDetails>
                </Accordion>

                <Accordion
                  expanded={expandedAccordion === 'ingredients'}
                  onChange={handleAccordionChange('ingredients')}
                  elevation={0}
                  sx={{
                    border: '1px solid #eee',
                    borderRadius: '8px !important',
                    mb: 1.5,
                    '&::before': { display: 'none' },
                  }}
                >
                  <AccordionSummary
                    expandIcon={<ExpandMoreIcon sx={{ color: primary }} />}
                    sx={{ px: 2.5 }}
                  >
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, color: primary }}>
                      Ingredients
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails sx={{ px: 2.5, pb: 2.5 }}>
                    <Typography variant="body2" sx={{ color: '#666', lineHeight: 1.8 }}>
                      Formulated with skin-loving ingredients. Free from parabens, sulfates,
                      phthalates, and mineral oil. Dermatologically tested. Please refer to
                      the product packaging for the complete ingredient list.
                    </Typography>
                  </AccordionDetails>
                </Accordion>

                <Accordion
                  expanded={expandedAccordion === 'shipping'}
                  onChange={handleAccordionChange('shipping')}
                  elevation={0}
                  sx={{
                    border: '1px solid #eee',
                    borderRadius: '8px !important',
                    '&::before': { display: 'none' },
                  }}
                >
                  <AccordionSummary
                    expandIcon={<ExpandMoreIcon sx={{ color: primary }} />}
                    sx={{ px: 2.5 }}
                  >
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, color: primary }}>
                      Shipping & Returns
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails sx={{ px: 2.5, pb: 2.5 }}>
                    <Typography variant="body2" sx={{ color: '#666', lineHeight: 1.8 }}>
                      Free standard shipping on orders over $50. Express shipping available
                      at checkout. 30-day return policy for unused products in original
                      packaging. Contact our customer service team for return authorization.
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              </Box>
            </Box>
          </Grid>
        </Grid>

        {/* You May Also Like Section */}
        <Box sx={{ mt: 10, mb: 4 }}>
          <Divider sx={{ mb: 5 }} />
          <Typography
            variant="h4"
            sx={{
              fontWeight: 800,
              color: primary,
              textAlign: 'center',
              mb: 1,
            }}
          >
            You May Also Like
          </Typography>
          <Typography
            variant="body1"
            sx={{ color: '#888', textAlign: 'center', mb: 5 }}
          >
            Complete your beauty collection
          </Typography>

          <Grid container spacing={3}>
            {relatedProducts.map((relProduct) => (
              <Grid item xs={6} sm={3} key={relProduct.id}>
                <Card
                  component={Link}
                  to={`/product/${relProduct.id}`}
                  sx={{
                    textDecoration: 'none',
                    color: 'inherit',
                    borderRadius: 3,
                    overflow: 'hidden',
                    boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
                    transition: 'all 0.3s ease',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    '&:hover': {
                      transform: 'translateY(-6px)',
                      boxShadow: '0 12px 32px rgba(0,0,0,0.12)',
                    },
                    '&:hover .related-img': {
                      transform: 'scale(1.08)',
                    },
                  }}
                >
                  {relProduct.badge && (
                    <Chip
                      label={relProduct.badge}
                      size="small"
                      sx={{
                        position: 'absolute',
                        top: 10,
                        left: 10,
                        zIndex: 2,
                        backgroundColor:
                          relProduct.badge === 'New'
                            ? hudaPink
                            : relProduct.badge === 'Bestseller'
                            ? secondary
                            : 'rgba(232, 180, 184, 0.9)',
                        color: primary,
                        fontWeight: 700,
                        fontSize: '0.68rem',
                      }}
                    />
                  )}
                  <Box sx={{ overflow: 'hidden', position: 'relative' }}>
                    <CardMedia
                      component="img"
                      image={relProduct.image}
                      alt={relProduct.name}
                      className="related-img"
                      sx={{
                        height: { xs: 160, sm: 200 },
                        objectFit: 'cover',
                        transition: 'transform 0.5s ease',
                      }}
                    />
                  </Box>
                  <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: 700,
                        color: primary,
                        mb: 0.5,
                        fontSize: '0.85rem',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                      }}
                    >
                      {relProduct.name}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 0.5 }}>
                      <Rating
                        value={relProduct.rating}
                        precision={0.1}
                        readOnly
                        size="small"
                        sx={{ color: secondary, fontSize: '0.85rem' }}
                      />
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Typography
                        variant="body2"
                        sx={{ fontWeight: 800, color: primary }}
                      >
                        ${relProduct.price.toFixed(2)}
                      </Typography>
                      {relProduct.originalPrice > relProduct.price && (
                        <Typography
                          variant="caption"
                          sx={{ textDecoration: 'line-through', color: '#bbb' }}
                        >
                          ${relProduct.originalPrice.toFixed(2)}
                        </Typography>
                      )}
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    </Box>
  );
};

export default ProductDetail;
