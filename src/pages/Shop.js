import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Container,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
  Rating,
  Box,
  Chip,
  Slider,
  Drawer,
  FormControl,
  Select,
  MenuItem,
  IconButton,
  FormGroup,
  FormControlLabel,
  Checkbox,
  Divider,
  useMediaQuery,
  useTheme,
  InputLabel,
} from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import FilterListIcon from '@mui/icons-material/FilterList';
import CloseIcon from '@mui/icons-material/Close';
import products from '../data/products';
import { useCart } from '../data/CartContext';

const CATEGORIES = ['All', 'Eyes', 'Lips', 'Face'];

const PRICE_RANGES = [
  { label: 'All Prices', min: 0, max: Infinity },
  { label: 'Under $25', min: 0, max: 25 },
  { label: '$25 - $40', min: 25, max: 40 },
  { label: '$40 - $60', min: 40, max: 60 },
  { label: '$60+', min: 60, max: Infinity },
];

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
];

const hudaPink = '#e8b4b8';
const secondary = '#c9a96e';
const primary = '#1a1a1a';

const Shop = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { addToCart, toggleWishlist, isInWishlist } = useCart();

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedPriceRange, setSelectedPriceRange] = useState(0);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState('newest');
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);

  const filteredAndSortedProducts = useMemo(() => {
    let filtered = [...products];

    // Category filter
    if (selectedCategory !== 'All') {
      filtered = filtered.filter((p) => p.category === selectedCategory);
    }

    // Price range filter
    const priceRange = PRICE_RANGES[selectedPriceRange];
    filtered = filtered.filter(
      (p) => p.price >= priceRange.min && p.price <= priceRange.max
    );

    // Rating filter
    if (minRating > 0) {
      filtered = filtered.filter((p) => p.rating >= minRating);
    }

    // Sort
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
      default:
        filtered.sort((a, b) => b.id - a.id);
        break;
    }

    return filtered;
  }, [selectedCategory, selectedPriceRange, minRating, sortBy]);

  const handleAddToCart = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
  };

  const handleToggleWishlist = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  // Sidebar filter content (shared between permanent sidebar and mobile drawer)
  const filterContent = (
    <Box sx={{ p: 3 }}>
      {isMobile && (
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6" sx={{ fontWeight: 700, color: primary }}>
            Filters
          </Typography>
          <IconButton onClick={() => setFilterDrawerOpen(false)}>
            <CloseIcon />
          </IconButton>
        </Box>
      )}

      {!isMobile && (
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, color: primary }}>
          Filters
        </Typography>
      )}

      <Divider sx={{ mb: 3 }} />

      {/* Category Filter */}
      <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1.5, color: primary }}>
        Category
      </Typography>
      <FormGroup sx={{ mb: 3 }}>
        {CATEGORIES.map((cat) => (
          <FormControlLabel
            key={cat}
            control={
              <Checkbox
                checked={selectedCategory === cat}
                onChange={() => setSelectedCategory(cat)}
                sx={{
                  color: secondary,
                  '&.Mui-checked': { color: secondary },
                }}
              />
            }
            label={
              <Typography variant="body2" sx={{ color: primary }}>
                {cat}
              </Typography>
            }
          />
        ))}
      </FormGroup>

      <Divider sx={{ mb: 3 }} />

      {/* Price Range Filter */}
      <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1.5, color: primary }}>
        Price Range
      </Typography>
      <FormGroup sx={{ mb: 3 }}>
        {PRICE_RANGES.map((range, index) => (
          <FormControlLabel
            key={range.label}
            control={
              <Checkbox
                checked={selectedPriceRange === index}
                onChange={() => setSelectedPriceRange(index)}
                sx={{
                  color: secondary,
                  '&.Mui-checked': { color: secondary },
                }}
              />
            }
            label={
              <Typography variant="body2" sx={{ color: primary }}>
                {range.label}
              </Typography>
            }
          />
        ))}
      </FormGroup>

      <Divider sx={{ mb: 3 }} />

      {/* Rating Filter */}
      <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1.5, color: primary }}>
        Minimum Rating
      </Typography>
      <Box sx={{ px: 1, mb: 3 }}>
        <Slider
          value={minRating}
          onChange={(e, val) => setMinRating(val)}
          min={0}
          max={5}
          step={0.5}
          valueLabelDisplay="auto"
          marks={[
            { value: 0, label: 'All' },
            { value: 3, label: '3+' },
            { value: 4, label: '4+' },
            { value: 5, label: '5' },
          ]}
          sx={{
            color: secondary,
            '& .MuiSlider-thumb': {
              backgroundColor: secondary,
            },
            '& .MuiSlider-track': {
              backgroundColor: secondary,
            },
          }}
        />
        {minRating > 0 && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1 }}>
            <Rating value={minRating} precision={0.5} readOnly size="small" sx={{ color: secondary }} />
            <Typography variant="body2" color="text.secondary">
              & up
            </Typography>
          </Box>
        )}
      </Box>

      <Divider sx={{ mb: 3 }} />

      {/* Reset Filters */}
      <Button
        fullWidth
        variant="outlined"
        onClick={() => {
          setSelectedCategory('All');
          setSelectedPriceRange(0);
          setMinRating(0);
        }}
        sx={{
          borderColor: primary,
          color: primary,
          textTransform: 'none',
          fontWeight: 600,
          '&:hover': {
            borderColor: secondary,
            color: secondary,
            backgroundColor: 'rgba(201, 169, 110, 0.04)',
          },
        }}
      >
        Reset Filters
      </Button>
    </Box>
  );

  return (
    <Box sx={{ backgroundColor: '#faf9f7', minHeight: '100vh' }}>
      <Container maxWidth="xl" sx={{ py: 4 }}>
        {/* Page Header */}
        <Box
          sx={{
            textAlign: 'center',
            mb: 5,
            pt: 2,
          }}
        >
          <Typography
            variant="h3"
            sx={{
              fontWeight: 800,
              color: primary,
              letterSpacing: '0.02em',
              mb: 1,
            }}
          >
            Shop All Products
          </Typography>
          <Typography variant="body1" sx={{ color: '#777', maxWidth: 500, mx: 'auto' }}>
            Discover the full range of Huda Beauty products
          </Typography>
        </Box>

        {/* Toolbar: Mobile Filter Button + Sort */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            mb: 3,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {isMobile && (
              <Button
                startIcon={<FilterListIcon />}
                onClick={() => setFilterDrawerOpen(true)}
                sx={{
                  color: primary,
                  textTransform: 'none',
                  fontWeight: 600,
                  border: `1px solid ${primary}`,
                  borderRadius: 2,
                  px: 2,
                }}
              >
                Filters
              </Button>
            )}
            <Typography variant="body2" sx={{ color: '#777' }}>
              {filteredAndSortedProducts.length} product
              {filteredAndSortedProducts.length !== 1 ? 's' : ''}
            </Typography>
          </Box>

          <FormControl size="small" sx={{ minWidth: 180 }}>
            <InputLabel id="sort-label" sx={{ color: '#777' }}>
              Sort By
            </InputLabel>
            <Select
              labelId="sort-label"
              value={sortBy}
              label="Sort By"
              onChange={(e) => setSortBy(e.target.value)}
              sx={{
                borderRadius: 2,
                '& .MuiOutlinedInput-notchedOutline': {
                  borderColor: '#ddd',
                },
              }}
            >
              {SORT_OPTIONS.map((opt) => (
                <MenuItem key={opt.value} value={opt.value}>
                  {opt.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        <Grid container spacing={3}>
          {/* Desktop Sidebar */}
          {!isMobile && (
            <Grid item md={3} lg={2.5}>
              <Box
                sx={{
                  backgroundColor: '#fff',
                  borderRadius: 3,
                  boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
                  position: 'sticky',
                  top: 90,
                }}
              >
                {filterContent}
              </Box>
            </Grid>
          )}

          {/* Mobile Filter Drawer */}
          <Drawer
            anchor="left"
            open={filterDrawerOpen}
            onClose={() => setFilterDrawerOpen(false)}
            PaperProps={{
              sx: { width: 300, borderTopRightRadius: 16, borderBottomRightRadius: 16 },
            }}
          >
            {filterContent}
          </Drawer>

          {/* Product Grid */}
          <Grid item xs={12} md={9} lg={9.5}>
            <Grid container spacing={3}>
              {filteredAndSortedProducts.length === 0 ? (
                <Grid item xs={12}>
                  <Box sx={{ textAlign: 'center', py: 8 }}>
                    <Typography variant="h6" sx={{ color: '#999', mb: 1 }}>
                      No products found
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#bbb' }}>
                      Try adjusting your filters
                    </Typography>
                  </Box>
                </Grid>
              ) : (
                filteredAndSortedProducts.map((product) => (
                  <Grid item xs={6} sm={4} lg={3} key={product.id}>
                    <Card
                      component={Link}
                      to={`/product/${product.id}`}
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
                        position: 'relative',
                        '&:hover': {
                          transform: 'translateY(-6px)',
                          boxShadow: '0 12px 32px rgba(0,0,0,0.12)',
                        },
                        '&:hover .product-image': {
                          transform: 'scale(1.08)',
                        },
                        '&:hover .hover-actions': {
                          opacity: 1,
                        },
                      }}
                    >
                      {/* Badge */}
                      {product.badge && (
                        <Chip
                          label={product.badge}
                          size="small"
                          sx={{
                            position: 'absolute',
                            top: 12,
                            left: 12,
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
                            fontSize: '0.7rem',
                            letterSpacing: '0.03em',
                          }}
                        />
                      )}

                      {/* Wishlist Icon */}
                      <IconButton
                        className="hover-actions"
                        onClick={(e) => handleToggleWishlist(e, product)}
                        sx={{
                          position: 'absolute',
                          top: 8,
                          right: 8,
                          zIndex: 2,
                          backgroundColor: 'rgba(255,255,255,0.9)',
                          opacity: { xs: 1, md: 0 },
                          transition: 'opacity 0.3s ease',
                          '&:hover': {
                            backgroundColor: '#fff',
                          },
                        }}
                      >
                        {isInWishlist(product.id) ? (
                          <FavoriteIcon sx={{ color: '#e74c6f', fontSize: 20 }} />
                        ) : (
                          <FavoriteBorderIcon sx={{ color: '#999', fontSize: 20 }} />
                        )}
                      </IconButton>

                      {/* Product Image */}
                      <Box sx={{ overflow: 'hidden', position: 'relative' }}>
                        <CardMedia
                          component="img"
                          image={product.image}
                          alt={product.name}
                          className="product-image"
                          sx={{
                            height: { xs: 180, sm: 220, md: 260 },
                            objectFit: 'cover',
                            transition: 'transform 0.5s ease',
                          }}
                        />
                      </Box>

                      {/* Product Info */}
                      <CardContent
                        sx={{
                          flexGrow: 1,
                          display: 'flex',
                          flexDirection: 'column',
                          p: { xs: 1.5, sm: 2 },
                          '&:last-child': { pb: 2 },
                        }}
                      >
                        <Typography
                          variant="body2"
                          sx={{
                            fontWeight: 700,
                            color: primary,
                            mb: 0.5,
                            fontSize: { xs: '0.8rem', sm: '0.9rem' },
                            lineHeight: 1.3,
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden',
                          }}
                        >
                          {product.name}
                        </Typography>

                        {/* Rating */}
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
                          <Rating
                            value={product.rating}
                            precision={0.1}
                            readOnly
                            size="small"
                            sx={{
                              color: secondary,
                              fontSize: { xs: '0.85rem', sm: '1rem' },
                            }}
                          />
                          <Typography
                            variant="caption"
                            sx={{ color: '#999', fontSize: { xs: '0.65rem', sm: '0.75rem' } }}
                          >
                            ({product.reviews})
                          </Typography>
                        </Box>

                        {/* Price */}
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
                          <Typography
                            variant="body1"
                            sx={{
                              fontWeight: 800,
                              color: primary,
                              fontSize: { xs: '0.95rem', sm: '1.05rem' },
                            }}
                          >
                            ${product.price.toFixed(2)}
                          </Typography>
                          {product.originalPrice > product.price && (
                            <Typography
                              variant="body2"
                              sx={{
                                textDecoration: 'line-through',
                                color: '#bbb',
                                fontSize: { xs: '0.8rem', sm: '0.85rem' },
                              }}
                            >
                              ${product.originalPrice.toFixed(2)}
                            </Typography>
                          )}
                        </Box>

                        {/* Add to Cart Button */}
                        <Box sx={{ mt: 'auto' }}>
                          <Button
                            variant="contained"
                            fullWidth
                            size="small"
                            startIcon={<ShoppingCartIcon sx={{ fontSize: 16 }} />}
                            onClick={(e) => handleAddToCart(e, product)}
                            sx={{
                              backgroundColor: primary,
                              color: '#fff',
                              textTransform: 'none',
                              fontWeight: 600,
                              borderRadius: 2,
                              fontSize: { xs: '0.7rem', sm: '0.8rem' },
                              py: { xs: 0.8, sm: 1 },
                              '&:hover': {
                                backgroundColor: secondary,
                                color: primary,
                              },
                            }}
                          >
                            Add to Cart
                          </Button>
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>
                ))
              )}
            </Grid>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Shop;
